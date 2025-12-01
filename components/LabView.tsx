import React, { useState } from 'react';
import { useBlockchain } from './BlockchainContext';
import { EventType, TransactionData } from '../types';

export const LabView: React.FC = () => {
  const { addBlock, isLoading, chain } = useBlockchain();
  const availableBatches = Array.from(new Set(
    chain.filter(b => b.data.type === EventType.PROCESSING).map(b => b.data.batchId)
  ));

  const [formData, setFormData] = useState({
    batchId: availableBatches[0] || '',
    moisture: '8',
    pesticides: 'Not Detected',
    heavyMetals: 'Pass (<1ppm)'
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const transaction: TransactionData = {
      id: crypto.randomUUID(),
      batchId: formData.batchId,
      type: EventType.QUALITY_TEST,
      actor: 'Certified-Lab-042',
      location: { latitude: 28.61, longitude: 77.20 },
      details: {
        moistureContent: `${formData.moisture}%`,
        pesticideResidue: formData.pesticides,
        heavyMetals: formData.heavyMetals,
        dnaBarcoding: 'Verified Species Match'
      },
      metadata: {
        resourceType: 'QualityTest',
        status: 'verified'
      }
    };

    await addBlock(transaction, 'LAB_SIGNATURE_RSA2048');
    alert("Quality Certificate issued on blockchain.");
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="bg-white rounded-xl shadow-lg border border-blue-100 overflow-hidden">
        <div className="bg-blue-800 p-6 text-white">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
            Quality Control Lab
          </h2>
          <p className="text-blue-200 text-sm mt-1">Upload Certificates of Analysis (CoA)</p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
           <div>
            <label className="block text-sm font-medium text-gray-700">Select Batch to Test</label>
            <select 
              value={formData.batchId}
              onChange={(e) => setFormData({...formData, batchId: e.target.value})}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
            >
              <option value="">-- Select Batch --</option>
              {availableBatches.map(b => <option key={b} value={b}>{b}</option>)}
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
             <div>
              <label className="block text-sm font-medium text-gray-700">Moisture (%)</label>
              <input 
                type="number"
                value={formData.moisture}
                onChange={(e) => setFormData({...formData, moisture: e.target.value})}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Pesticides</label>
              <select
                value={formData.pesticides}
                onChange={(e) => setFormData({...formData, pesticides: e.target.value})}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
              >
                <option>Not Detected</option>
                <option>Detected (Below Limit)</option>
                <option>High (FAIL)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Heavy Metals</label>
               <select
                value={formData.heavyMetals}
                onChange={(e) => setFormData({...formData, heavyMetals: e.target.value})}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
              >
                <option>Pass (&lt;1ppm)</option>
                <option>Fail</option>
              </select>
            </div>
          </div>

          <button 
            type="submit" 
            disabled={isLoading || !formData.batchId}
            className="w-full bg-blue-600 text-white py-3 rounded-md hover:bg-blue-700 transition disabled:opacity-50 font-semibold shadow-md"
          >
            {isLoading ? 'Verifying...' : 'Issue Certificate'}
          </button>
        </form>
      </div>
    </div>
  );
};