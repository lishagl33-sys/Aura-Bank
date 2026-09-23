import React, { createContext, useContext, useState, useEffect } from 'react';
import { OfflineQueuedTransfer } from '../types/index.js';
import { apiRequest } from '../services/api.js';

interface OfflineSyncContextType {
  isOnline: boolean;
  toggleSimulatedOffline: () => void;
  isSimulatedOffline: boolean;
  queuedTransfers: OfflineQueuedTransfer[];
  enqueueTransfer: (transfer: Omit<OfflineQueuedTransfer, 'clientReferenceId' | 'queuedAt' | 'status'>) => Promise<string>;
  syncQueuedTransfers: () => Promise<void>;
  isSyncing: boolean;
}

const OfflineSyncContext = createContext<OfflineSyncContextType | undefined>(undefined);

export const OfflineSyncProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [browserOnline, setBrowserOnline] = useState<boolean>(navigator.onLine);
  const [isSimulatedOffline, setIsSimulatedOffline] = useState<boolean>(false);
  const [queuedTransfers, setQueuedTransfers] = useState<OfflineQueuedTransfer[]>(() => {
    try {
      const saved = localStorage.getItem('aura_offline_queue');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [isSyncing, setIsSyncing] = useState<boolean>(false);

  const effectiveOnline = browserOnline && !isSimulatedOffline;

  useEffect(() => {
    const handleOnline = () => setBrowserOnline(true);
    const handleOffline = () => setBrowserOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  useEffect(() => {
    localStorage.setItem('aura_offline_queue', JSON.stringify(queuedTransfers));
  }, [queuedTransfers]);

  // Automatically sync whenever coming back online
  useEffect(() => {
    if (effectiveOnline && queuedTransfers.length > 0 && !isSyncing) {
      syncQueuedTransfers();
    }
  }, [effectiveOnline]);

  const toggleSimulatedOffline = () => {
    setIsSimulatedOffline(prev => !prev);
  };

  const enqueueTransfer = async (
    transfer: Omit<OfflineQueuedTransfer, 'clientReferenceId' | 'queuedAt' | 'status'>
  ): Promise<string> => {
    const clientReferenceId = `OFFLINE-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const newEntry: OfflineQueuedTransfer = {
      ...transfer,
      clientReferenceId,
      queuedAt: new Date().toISOString(),
      status: 'pending'
    };

    setQueuedTransfers(prev => [...prev, newEntry]);
    return clientReferenceId;
  };

  const syncQueuedTransfers = async () => {
    if (!effectiveOnline || queuedTransfers.length === 0 || isSyncing) return;

    setIsSyncing(true);
    try {
      const pending = queuedTransfers.filter(q => q.status === 'pending');
      if (pending.length === 0) {
        setIsSyncing(false);
        return;
      }

      await apiRequest('/transfers/sync-offline', {
        method: 'POST',
        body: JSON.stringify({ queuedTransfers: pending })
      });

      // Clear synced transfers
      setQueuedTransfers([]);
      localStorage.removeItem('aura_offline_queue');
    } catch (err) {
      console.error('Offline queue sync error:', err);
    } finally {
      setIsSyncing(false);
    }
  };

  return (
    <OfflineSyncContext.Provider
      value={{
        isOnline: effectiveOnline,
        isSimulatedOffline,
        toggleSimulatedOffline,
        queuedTransfers,
        enqueueTransfer,
        syncQueuedTransfers,
        isSyncing
      }}
    >
      {children}
    </OfflineSyncContext.Provider>
  );
};

export const useOfflineSync = () => {
  const context = useContext(OfflineSyncContext);
  if (!context) {
    throw new Error('useOfflineSync must be used within OfflineSyncProvider');
  }
  return context;
};