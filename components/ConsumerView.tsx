import React, { useState } from 'react';
import { useBlockchain } from './BlockchainContext';
import { generateConsumerStory } from '../services/geminiService';

export const ConsumerView: React.FC = () => {
  const { getHistoryByBatchId } = useBlockchain();
  const [searchId, setSearchId] = useState('');
  const [history, setHistory] = useState<any[]>([]);
  const [story, setStory] = useState<string>('');
  const [loadingStory, setLoadingStory] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    const blocks = getHistoryByBatchId(searchId);
    setHistory(blocks);
    setStory('');

    if (blocks.length > 0) {
      setLoadingStory(true);
      const generatedStory = await generateConsumerStory(blocks.map(b => b.data));
      setStory(generatedStory);
      setLoadingStory(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-emerald-900 tracking-tight">Trace Your Wellness</h1>
        <p className="text-emerald-700 max-w-xl mx-auto">
          Scan the QR code on your product or enter the Batch ID to verify authenticity, origin, and quality.
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-lg mx-auto border border-emerald-100">
        <form onSubmit={handleSearch} className="flex gap-2">
          <input
            type="text"
            placeholder="Enter Batch ID (e.g. BATCH-1234)"
            value={searchId}
            onChange={(e) => setSearchId(e.target.value)}
            className="flex-1 border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-emerald-500 outline-none"
          />
          <button 
            type="submit"
            className="bg-emerald-600 text-white px-6 py-3 rounded-lg hover:bg-emerald-700 font-semibold transition"
          >
            Trace
          </button>
        </form>
      </div>

      {history.length > 0 && (
        <div className="space-y-8 animate-fade-in">
           {/* AI Story Section */}
          <div className="bg-gradient-to-br from-emerald-50 to-white p-6 rounded-2xl border border-emerald-100 shadow-sm relative overflow-hidden">
             <div className="absolute top-0 right-0 p-4 opacity-10">
                <svg className="w-32 h-32" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5zm0 9l2.5-1.25L12 8.5l-2.5 1.25L12 11zm0 2.5l-5-2.5-5 2.5L12 22l10-8.5-5-2.5-5 2.5z"/></svg>
             </div>
             <h3 className="text-xl font-bold text-emerald-800 mb-3 flex items-center gap-2">
               <span className="bg-emerald-200 text-emerald-800 text-xs px-2 py-1 rounded-full uppercase tracking-wider">AI Insight</span>
               Product Story
             </h3>
             {loadingStory ? (
               <div className="animate-pulse flex space-x-4">
                 <div className="flex-1 space-y-4 py-1">
                   <div className="h-4 bg-emerald-100 rounded w-3/4"></div>
                   <div className="h-4 bg-emerald-100 rounded"></div>
                 </div>
               </div>
             ) : (
               <p className="text-gray-700 leading-relaxed italic">"{story}"</p>
             )}
          </div>

          {/* Timeline */}
          <div className="relative border-l-4 border-emerald-200 ml-6 space-y-8 pb-8">
            {history.map((block) => (
              <div key={block.hash} className="relative pl-8 group">
                {/* Dot */}
                <div className="absolute -left-[13px] top-0 bg-emerald-100 border-4 border-emerald-500 w-6 h-6 rounded-full group-hover:scale-110 transition-transform"></div>
                
                {/* Content Card */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="text-lg font-bold text-gray-800">{block.data.type}</h4>
                    <span className="text-xs font-mono text-gray-400 bg-gray-50 px-2 py-1 rounded">
                      {new Date(block.timestamp).toLocaleDateString()}
                    </span>
                  </div>
                  
                  <div className="text-sm text-gray-600 mb-4">
                    <p><span className="font-semibold">Actor:</span> {block.data.actor}</p>
                    <p><span className="font-semibold">Location:</span> {block.data.location.latitude.toFixed(4)}, {block.data.location.longitude.toFixed(4)}</p>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-3 text-sm grid grid-cols-2 gap-2">
                    {Object.entries(block.data.details).map(([key, value]) => (
                      <div key={key}>
                        <span className="text-gray-500 capitalize">{key.replace(/([A-Z])/g, ' $1')}:</span>
                        <span className="block text-gray-800 font-medium">{String(value)}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 pt-3 border-t border-gray-100 flex justify-between items-center text-xs">
                    <div className="text-emerald-600 flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                      Verified on Blockchain
                    </div>
                    <div className="font-mono text-gray-400 truncate w-32" title={block.hash}>
                      Hash: {block.hash.substring(0, 10)}...
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {history.length === 0 && searchId && !loadingStory && (
        <div className="text-center text-gray-500 py-12">
          <p>No records found for this Batch ID.</p>
        </div>
      )}
    </div>
  );
};