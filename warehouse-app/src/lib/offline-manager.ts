import { openDB, DBSchema, IDBPDatabase } from 'idb';

interface OfflineDB extends DBSchema {
  operations: {
    key: string;
    value: {
      id: string;
      type: 'create' | 'update' | 'delete';
      collection: string;
      docId?: string;
      data: any;
      timestamp: number;
      userId: string;
      synced: boolean;
      retries: number;
    };
    indexes: { 
      'synced': boolean;
      'timestamp': number;
    };
  };
  cache: {
    key: string;
    value: {
      collection: string;
      docId: string;
      data: any;
      timestamp: number;
    };
    indexes: { 
      'collection': string;
    };
  };
}

class OfflineManager {
  private db: IDBPDatabase<OfflineDB> | null = null;
  private syncInProgress = false;
  private listeners: Array<() => void> = [];

  async init() {
    if (this.db) return;

    this.db = await openDB<OfflineDB>('warehouse-offline', 1, {
      upgrade(db) {
        // Operations queue
        if (!db.objectStoreNames.contains('operations')) {
          const opStore = db.createObjectStore('operations', { keyPath: 'id' });
          opStore.createIndex('synced', 'synced');
          opStore.createIndex('timestamp', 'timestamp');
        }
        
        // Data cache
        if (!db.objectStoreNames.contains('cache')) {
          const cacheStore = db.createObjectStore('cache', { keyPath: 'key' });
          cacheStore.createIndex('collection', 'collection');
        }
      },
    });

    console.log('✅ Offline Manager initialized');
  }

  // Add operation to queue
  async addOperation(operation: Omit<OfflineDB['operations']['value'], 'id' | 'synced' | 'retries'>) {
    if (!this.db) await this.init();

    const op: OfflineDB['operations']['value'] = {
      ...operation,
      id: `${Date.now()}-${Math.random().toString(36).substring(7)}`,
      synced: false,
      retries: 0,
    };

    await this.db!.add('operations', op);
    this.notifyListeners();

    console.log('📝 Operation queued:', op);

    // Try sync if online
    if (navigator.onLine) {
      this.sync();
    }

    return op.id;
  }

  // Cache data locally
  async cacheData(collection: string, docId: string, data: any) {
    if (!this.db) await this.init();

    await this.db!.put('cache', {
      key: `${collection}/${docId}`,
      collection,
      docId,
      data,
      timestamp: Date.now(),
    });
  }

  // Get cached data
  async getCachedData(collection: string, docId: string) {
    if (!this.db) await this.init();

    const cached = await this.db!.get('cache', `${collection}/${docId}`);
    return cached?.data;
  }

  // Get all cached data for a collection
  async getCachedCollection(collection: string) {
    if (!this.db) await this.init();

    const tx = this.db!.transaction('cache', 'readonly');
    const index = tx.store.index('collection');
    const items = await index.getAll(collection);
    
    return items.map(item => item.data);
  }

  // Clear cache
  async clearCache() {
    if (!this.db) await this.init();
    await this.db!.clear('cache');
    console.log('🗑️ Cache cleared');
  }

  // Sync pending operations
  async sync() {
    if (this.syncInProgress || !navigator.onLine) {
      return;
    }

    this.syncInProgress = true;
    console.log('🔄 Starting sync...');

    try {
      if (!this.db) await this.init();

      // Get all unsynced operations
      const tx = this.db!.transaction('operations', 'readonly');
      const index = tx.store.index('synced');
      const operations = await index.getAll(IDBKeyRange.only(false));

      // Sort by timestamp
      operations.sort((a, b) => a.timestamp - b.timestamp);

      console.log(`📦 Found ${operations.length} pending operations`);

      for (const op of operations) {
        try {
          await this.executeOperation(op);

          // Mark as synced by deleting
          await this.db!.delete('operations', op.id);
          console.log('✅ Synced operation:', op.id);

        } catch (error) {
          console.error('❌ Sync error for operation:', op, error);

          // Increment retries
          op.retries++;

          // Max 3 retries
          if (op.retries >= 3) {
            console.error('⚠️ Max retries reached, removing operation:', op);
            await this.db!.delete('operations', op.id);
          } else {
            await this.db!.put('operations', op);
          }
        }
      }

      console.log('✅ Sync completed');
      this.notifyListeners();

    } catch (error) {
      console.error('❌ Sync failed:', error);
    } finally {
      this.syncInProgress = false;
    }
  }

  private async executeOperation(op: OfflineDB['operations']['value']) {
    // This will be implemented with actual Firebase calls
    // For now, we'll just log
    console.log('Executing operation:', op);
    
    // In real implementation, this would call Firebase
    // Example:
    // const { collection, docId, data, type } = op;
    // switch (type) {
    //   case 'create':
    //     await addDoc(collection(db, collection), data);
    //     break;
    //   case 'update':
    //     await updateDoc(doc(db, collection, docId!), data);
    //     break;
    //   case 'delete':
    //     await deleteDoc(doc(db, collection, docId!));
    //     break;
    // }
  }

  // Get pending operations count
  async getPendingCount(): Promise<number> {
    if (!this.db) await this.init();
    
    const tx = this.db!.transaction('operations', 'readonly');
    const index = tx.store.index('synced');
    const count = await index.count(IDBKeyRange.only(false));
    
    return count;
  }

  // Subscribe to changes
  onChange(callback: () => void) {
    this.listeners.push(callback);
    return () => {
      this.listeners = this.listeners.filter(cb => cb !== callback);
    };
  }

  private notifyListeners() {
    this.listeners.forEach(callback => callback());
  }

  // Check if syncing
  isSyncing(): boolean {
    return this.syncInProgress;
  }
}

export const offlineManager = new OfflineManager();

// Auto-sync when coming online
if (typeof window !== 'undefined') {
  window.addEventListener('online', () => {
    console.log('🌐 Network restored, starting sync...');
    offlineManager.sync();
  });

  window.addEventListener('offline', () => {
    console.log('📴 Network lost, working offline...');
  });
}
