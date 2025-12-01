import React, { useState } from 'react';
import { useBlockchain } from './BlockchainContext';
import { EventType, TransactionData } from '../types';

export const ProcessorView: React.FC = () => {
  const { addBlock, isLoading, chain } = useBlockchain();
  
  // Find recent batch IDs from chain for easier demo selection
  const availableBatches = Array.from(new Set(
    chain.filter(b => b.data.type === EventType.COLLECTION).map(b => b.data.batchId)
  ));

  const [formData, setFormData] = useState({
    batchId: availableBatches[0] || '',
    processType: 'Drying',
    temperature: '35',
    duration: '48h'
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const transaction: TransactionData = {
      id: crypto.randomUUID(),
      batchId: formData.batchId,
      type: EventType.PROCESSING,
      actor: 'Herbal-Processor-Unit-A',
      location: { latitude: 23.1, longitude: 75.2 }, // Demo static location
      details: {
        step: formData.processType,
        temperature: `${formData.temperature}°C`,
        duration: formData.duration,
        compliance: 'GAP Standard'
      },
      metadata: {
        resourceType: 'ProcessingStep',
        status: 'active'
      }
    };

    await addBlock(transaction, 'AUTO_VALIDATED');
    alert("Processing step recorded.");
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="bg-white rounded-xl shadow-lg border border-amber-100 overflow-hidden">
        <div className="bg-amber-700 p-6 text-white">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
            Processing Facility
          </h2>
          <p className="text-amber-200 text-sm mt-1">Log drying, grinding, or extraction steps</p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700">Select Batch</label>
            <select 
              value={formData.batchId}
              onChange={(e) => setFormData({...formData, batchId: e.target.value})}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
            >
              <option value="">-- Select Batch --</option>
              {availableBatches.map(b => <option key={b} value={b}>{b}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Process Type</label>
            <select 
               value={formData.processType}
               onChange={(e) => setFormData({...formData, processType: e.target.value})}
               className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
            >
              <option value="Drying">Shade Drying</option>
              <option value="Cleaning">Sorting & Cleaning</option>
              <option value="Grinding">Powder Grinding</option>
              <option value="Packaging">Vacuum Packaging</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Temp (°C)</label>
              <input 
                type="number"
                value={formData.temperature}
                onChange={(e) => setFormData({...formData, temperature: e.target.value})}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Duration</label>
              <input 
                type="text"
                value={formData.duration}
                onChange={(e) => setFormData({...formData, duration: e.target.value})}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
              />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={isLoading || !formData.batchId}
            className="w-full bg-amber-600 text-white py-3 rounded-md hover:bg-amber-700 transition disabled:opacity-50 font-semibold shadow-md"
          >
            {isLoading ? 'Processing...' : 'Log Process Step'}
          </button>
        </form>
      </div>
    </div>
  );
};