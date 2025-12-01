import React from 'react';
import { BlockchainProvider, useBlockchain } from './components/BlockchainContext';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { FarmerView } from './components/FarmerView';
import { ProcessorView } from './components/ProcessorView';
import { LabView } from './components/LabView';
import { ConsumerView } from './components/ConsumerView';
import { UserRole } from './types';

const MainContent = () => {
  const { currentUserRole } = useBlockchain();

  switch (currentUserRole) {
    case UserRole.FARMER: return <FarmerView />;
    case UserRole.PROCESSOR: return <ProcessorView />;
    case UserRole.LAB: return <LabView />;
    case UserRole.CONSUMER: return <ConsumerView />;
    case UserRole.DASHBOARD: 
    default:
        return <Dashboard />;
  }
};

const App = () => {
  return (
    <BlockchainProvider>
      <Layout>
        <MainContent />
      </Layout>
    </BlockchainProvider>
  );
};

export default App;