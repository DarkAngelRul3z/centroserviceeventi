import { useEffect, useState } from 'react';
import { offlineManager } from '@/lib/offline-manager';

export function useOffline() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [pendingOps, setPendingOps] = useState(0);
  const [isSyncing, setIsSyncing] = useState(false);

  useEffect(() => {
    const handleOnline = async () => {
      setIsOnline(true);
      setIsSyncing(true);
      await offlineManager.sync();
      setIsSyncing(false);
      updatePendingCount();
    };

    const handleOffline = () => {
      setIsOnline(false);
    };

    const updatePendingCount = async () => {
      const count = await offlineManager.getPendingCount();
      setPendingOps(count);
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Subscribe to offline manager changes
    const unsubscribe = offlineManager.onChange(() => {
      updatePendingCount();
      setIsSyncing(offlineManager.isSyncing());
    });

    // Initial count and sync check
    updatePendingCount();
    setIsSyncing(offlineManager.isSyncing());

    // Periodic update
    const interval = setInterval(updatePendingCount, 5000);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      unsubscribe();
      clearInterval(interval);
    };
  }, []);

  return {
    isOnline,
    pendingOps,
    isSyncing,
  };
}
