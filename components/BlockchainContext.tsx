import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { BlockchainBlock, TransactionData, UserRole, EventType } from '../types';

// Simple hash function for demo purposes (SHA-256 simulation)
const simpleHash = async (message: string) => {
  const msgBuffer = new TextEncoder().encode(message);
  const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
};

interface BlockchainContextType {
  chain: BlockchainBlock[];
  addBlock: (data: TransactionData, validatorSignature: string) => Promise<void>;
  getHistoryByBatchId: (batchId: string) => BlockchainBlock[];
  currentUserRole: UserRole;
  setCurrentUserRole: (role: UserRole) => void;
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
}

const BlockchainContext = createContext<BlockchainContextType | undefined>(undefined);

export const BlockchainProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [chain, setChain] = useState<BlockchainBlock[]>([]);
  const [currentUserRole, setCurrentUserRole] = useState<UserRole>(UserRole.DASHBOARD);
  const [isLoading, setIsLoading] = useState(false);

  // Initialize Genesis Block
  useEffect(() => {
    const initGenesis = async () => {
      const genesisData: TransactionData = {
        id: '0',
        batchId: '0',
        type: EventType.MANUFACTURING,
        actor: 'SYSTEM',
        location: { latitude: 0, longitude: 0 },
        details: { note: 'Genesis Block' },
        metadata: { resourceType: 'System', status: 'verified' }
      };
      const hash = await simpleHash(JSON.stringify(genesisData) + Date.now() + '0');
      setChain([{
        index: 0,
        timestamp: new Date().toISOString(),
        previousHash: '0',
        hash: hash,
        data: genesisData,
        validatorSignature: 'SYSTEM_VALIDATED'
      }]);
    };
    initGenesis();
  }, []);

  const addBlock = async (data: TransactionData, validatorSignature: string) => {
    setIsLoading(true);
    const previousBlock = chain[chain.length - 1];
    const newIndex = previousBlock.index + 1;
    const timestamp = new Date().toISOString();
    
    const blockString = `${newIndex}${previousBlock.hash}${timestamp}${JSON.stringify(data)}`;
    const newHash = await simpleHash(blockString);

    const newBlock: BlockchainBlock = {
      index: newIndex,
      timestamp,
      previousHash: previousBlock.hash,
      hash: newHash,
      data,
      validatorSignature
    };

    setChain(prev => [...prev, newBlock]);
    setIsLoading(false);
  };

  const getHistoryByBatchId = (batchId: string) => {
    return chain.filter(block => block.data.batchId === batchId);
  };

  return (
    <BlockchainContext.Provider value={{ 
      chain, 
      addBlock, 
      getHistoryByBatchId, 
      currentUserRole, 
      setCurrentUserRole,
      isLoading,
      setIsLoading
    }}>
      {children}
    </BlockchainContext.Provider>
  );
};

export const useBlockchain = () => {
  const context = useContext(BlockchainContext);
  if (!context) throw new Error("useBlockchain must be used within a BlockchainProvider");
  return context;
};