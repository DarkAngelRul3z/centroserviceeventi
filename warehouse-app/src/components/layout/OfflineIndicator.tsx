import { Wifi, WifiOff, Loader } from 'lucide-react';
import { useOffline } from '@/hooks/useOffline';

export function OfflineIndicator() {
  const { isOnline, pendingOps, isSyncing } = useOffline();

  return (
    <div className="fixed bottom-4 right-4 px-4 py-2 rounded-lg shadow-lg z-50 bg-white dark:bg-gray-800 border">
      {isSyncing ? (
        <div className="flex items-center gap-2 text-blue-600">
          <Loader className="animate-spin" size={16} />
          <span className="text-sm font-medium">Sincronizzazione...</span>
        </div>
      ) : isOnline ? (
        <div className="flex items-center gap-2 text-green-600">
          <Wifi size={16} />
          <span className="text-sm font-medium">Online</span>
          {pendingOps > 0 && (
            <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-0.5 rounded">
              {pendingOps} in coda
            </span>
          )}
        </div>
      ) : (
        <div className="flex items-center gap-2 text-orange-600">
          <WifiOff size={16} />
          <span className="text-sm font-medium">Offline</span>
          {pendingOps > 0 && (
            <span className="text-xs bg-orange-100 text-orange-800 px-2 py-0.5 rounded">
              {pendingOps} ops
            </span>
          )}
        </div>
      )}
    </div>
  );
}
