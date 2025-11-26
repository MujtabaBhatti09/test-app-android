import NetInfo from '@react-native-community/netinfo';
import { StorageService } from '../storage/asyncStorage';

interface SyncQueueItem {
  id: string;
  action: {
    type: string;
    data: any;
  };
  timestamp: string;
}

type SyncListener = (event: string, data?: any) => void;

class SyncService {
  private syncQueue: SyncQueueItem[] = [];
  private isOnline: boolean = true;
  private listeners: SyncListener[] = [];

  async init(): Promise<void> {
    this.syncQueue = await StorageService.get<SyncQueueItem[]>(
      StorageService.KEYS.SYNC_QUEUE,
      []
    ) || [];
    
    NetInfo.addEventListener(state => {
      this.isOnline = state.isConnected || false;
      if (this.isOnline && this.syncQueue.length > 0) {
        this.processSyncQueue();
      }
    });
  }

  addToQueue(action: { type: string; data: any }): void {
    const item: SyncQueueItem = {
      id: Date.now().toString(),
      action,
      timestamp: new Date().toISOString()
    };
    
    this.syncQueue.push(item);
    StorageService.save(StorageService.KEYS.SYNC_QUEUE, this.syncQueue);
  }

  async processSyncQueue(): Promise<void> {
    if (!this.isOnline || this.syncQueue.length === 0) return;

    console.log('Processing sync queue:', this.syncQueue.length, 'items');
    
    const processedItems = [...this.syncQueue];
    this.syncQueue = [];
    await StorageService.save(StorageService.KEYS.SYNC_QUEUE, []);
    
    this.notifyListeners('sync_complete', processedItems);
  }

  subscribe(listener: SyncListener): () => void {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  private notifyListeners(event: string, data?: any): void {
    this.listeners.forEach(listener => listener(event, data));
  }

  getQueueSize(): number {
    return this.syncQueue.length;
  }
}

export const syncService = new SyncService();