import { useEffect, useState } from 'react';
import NetInfo from '@react-native-community/netinfo';
import { syncService } from '../services/syncService';

interface UseOfflineSyncReturn {
  isOnline: boolean;
  queueSize: number;
}

export const useOfflineSync = (): UseOfflineSyncReturn => {
  const [isOnline, setIsOnline] = useState<boolean>(true);
  const [queueSize, setQueueSize] = useState<number>(0);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      setIsOnline(state.isConnected || false);
    });

    const syncUnsubscribe = syncService.subscribe((event) => {
      if (event === 'sync_complete') {
        setQueueSize(syncService.getQueueSize());
      }
    });

    syncService.init();
    setQueueSize(syncService.getQueueSize());

    return () => {
      unsubscribe();
      syncUnsubscribe();
    };
  }, []);

  return { isOnline, queueSize };
};