import React, { useState } from 'react';
import { useBlockchain } from './BlockchainContext';
import { EventType, TransactionData } from '../types';
import { validateTransaction } from '../services/geminiService';

export const FarmerView: React.FC = () => {
  const { addBlock, isLoading, setIsLoading } = useBlockchain();
  const [formData, setFormData] = useState({
    species: 'Withania somnifera (Ashwagandha)',
    quantity: '',
    batchId: `BATCH-${Math.floor(Math.random() * 10000)}`,
    locationName: 'Neemuch, Madhya Pradesh',
  });
  const [coords, setCoords] = useState<{lat: number, lng: number} | null>(null);
  const [validationResult, setValidationResult] = useState<{message: string, valid: boolean} | null>(null);

  const getGeoLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        setCoords({
          lat: position.coords.latitude,
          lng: position.coords.longitude
        });
      }, () => {
        // Fallback for demo if permission denied
        setCoords({ lat: 24.4764, lng: 74.8859 }); // Neemuch coordinates
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!coords) {
      alert("Please capture GPS location first.");
      return;
    }
    setIsLoading(true);

    const transaction: TransactionData = {
      id: crypto.randomUUID(),
      batchId: formData.batchId,
      type: EventType.COLLECTION,
      actor: 'Farmer-Cooperative-01',
      location: { latitude: coords.lat, longitude: coords.lng },
      details: {
        species: formData.species,
        quantity: `${formData.quantity} kg`,
        harvestMethod: 'Manual',
        partUsed: 'Root'
      },
      metadata: {
        resourceType: 'CollectionEvent',
        status: 'active'
      }
    };

    // AI Smart Contract Validation
    const verification = await validateTransaction(transaction);
    
    setValidationResult({ message: verification.message, valid: verification.isValid });

    if (verification.isValid) {
      await addBlock(transaction, `AI_SCORE_${verification.complianceScore}`);
      alert("Harvest recorded successfully on blockchain!");
      // Reset form (keep batch ID for flow simplicity or generate new?)
      // setFormData({...formData, batchId: `BATCH-${Math.floor(Math.random()*10000)}`}); 
    } else {
      alert(`Transaction Rejected by Smart Contract: ${verification.message}`);
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="bg-white rounded-xl shadow-lg border border-emerald-100 overflow-hidden">
        <div className="bg-emerald-800 p-6 text-white">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg>
            New Harvest Collection
          </h2>
          <p className="text-emerald-200 text-sm mt-1">Record a new botanical collection event</p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700">Batch ID</label>
            <input 
              type="text" 
              readOnly 
              value={formData.batchId} 
              className="mt-1 block w-full bg-gray-100 border-gray-300 rounded-md shadow-sm p-2 text-gray-600"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Species</label>
            <select 
              value={formData.species}
              onChange={(e) => setFormData({...formData, species: e.target.value})}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-emerald-500 focus:border-emerald-500"
            >
              <option value="Withania somnifera (Ashwagandha)">Withania somnifera (Ashwagandha)</option>
              <option value="Curcuma longa (Turmeric)">Curcuma longa (Turmeric)</option>
              <option value="Ocimum sanctum (Tulsi)">Ocimum sanctum (Tulsi)</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Quantity (kg)</label>
            <input 
              type="number" 
              required
              value={formData.quantity}
              onChange={(e) => setFormData({...formData, quantity: e.target.value})}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-emerald-500 focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">GPS Location</label>
            <div className="mt-1 flex items-center gap-4">
              <button 
                type="button" 
                onClick={getGeoLocation}
                className="bg-emerald-100 text-emerald-800 px-4 py-2 rounded-md hover:bg-emerald-200 transition text-sm font-medium flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                {coords ? 'Update Location' : 'Capture GPS'}
              </button>
              {coords && (
                <span className="text-xs text-gray-500 font-mono">
                  {coords.lat.toFixed(6)}, {coords.lng.toFixed(6)}
                </span>
              )}
            </div>
            {!coords && <p className="text-xs text-red-500 mt-1">Location required for Geo-Fencing validation.</p>}
          </div>

          {validationResult && (
             <div className={`p-4 rounded-md ${validationResult.valid ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`}>
                <p className="font-bold text-sm">AI Contract Result:</p>
                <p className="text-sm">{validationResult.message}</p>
             </div>
          )}

          <button 
            type="submit" 
            disabled={isLoading || !coords}
            className="w-full bg-emerald-600 text-white py-3 rounded-md hover:bg-emerald-700 transition disabled:opacity-50 disabled:cursor-not-allowed font-semibold shadow-md"
          >
            {isLoading ? 'Validating & Mining Block...' : 'Commit to Blockchain'}
          </button>
        </form>
      </div>
    </div>
  );
};