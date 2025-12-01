import React from 'react';
import { useBlockchain } from './BlockchainContext';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { EventType } from '../types';

export const Dashboard: React.FC = () => {
  const { chain } = useBlockchain();

  const totalTransactions = chain.length - 1; // Exclude genesis
  const uniqueBatches = new Set(chain.map(b => b.data.batchId)).size - 1;

  const eventCounts = chain.reduce((acc, block) => {
    if (block.index === 0) return acc;
    const type = block.data.type;
    acc[type] = (acc[type] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const barData = Object.keys(eventCounts).map(key => ({
    name: key.replace('Event', ''),
    count: eventCounts[key]
  }));

  const complianceData = [
    { name: 'Verified Compliant', value: 85, color: '#10B981' }, // Hardcoded demo stats + dynamic potentially
    { name: 'Pending Review', value: 10, color: '#F59E0B' },
    { name: 'Rejected', value: 5, color: '#EF4444' },
  ];

  return (
    <div className="p-6 space-y-6">
      <header>
        <h2 className="text-3xl font-bold text-emerald-900">Network Dashboard</h2>
        <p className="text-emerald-600">Real-time supply chain monitoring</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-emerald-100">
          <h3 className="text-gray-500 text-sm font-medium">Total Transactions</h3>
          <p className="text-4xl font-bold text-emerald-800">{totalTransactions}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-emerald-100">
          <h3 className="text-gray-500 text-sm font-medium">Active Batches</h3>
          <p className="text-4xl font-bold text-emerald-800">{Math.max(0, uniqueBatches)}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-emerald-100">
          <h3 className="text-gray-500 text-sm font-medium">Node Health</h3>
          <div className="flex items-center gap-2 mt-2">
            <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></span>
            <span className="text-lg font-semibold text-gray-700">Operational</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-emerald-100 h-80">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Transaction Types</h3>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" axisLine={false} tickLine={false} />
              <YAxis axisLine={false} tickLine={false} />
              <Tooltip cursor={{fill: '#ecfdf5'}} />
              <Bar dataKey="count" fill="#059669" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-emerald-100 h-80">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Compliance Audit</h3>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={complianceData}
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {complianceData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex justify-center gap-4 text-sm text-gray-600 mt-2">
            {complianceData.map(d => (
              <div key={d.name} className="flex items-center gap-1">
                <span className="w-3 h-3 rounded-full" style={{backgroundColor: d.color}}></span>
                {d.name}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-emerald-100 overflow-hidden">
        <div className="p-4 border-b border-gray-100 bg-gray-50">
          <h3 className="font-semibold text-gray-700">Recent Blocks</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-gray-500">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50">
              <tr>
                <th className="px-6 py-3">Block Index</th>
                <th className="px-6 py-3">Hash</th>
                <th className="px-6 py-3">Type</th>
                <th className="px-6 py-3">Timestamp</th>
              </tr>
            </thead>
            <tbody>
              {chain.slice().reverse().slice(0, 5).map((block) => (
                <tr key={block.hash} className="bg-white border-b hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-900">#{block.index}</td>
                  <td className="px-6 py-4 font-mono text-xs">{block.hash.substring(0, 16)}...</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold
                      ${block.data.type === EventType.COLLECTION ? 'bg-green-100 text-green-800' : 
                        block.data.type === EventType.QUALITY_TEST ? 'bg-blue-100 text-blue-800' : 'bg-yellow-100 text-yellow-800'}`}>
                      {block.data.type}
                    </span>
                  </td>
                  <td className="px-6 py-4">{new Date(block.timestamp).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};