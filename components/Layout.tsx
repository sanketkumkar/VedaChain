import React from 'react';
import { useBlockchain } from './BlockchainContext';
import { UserRole } from '../types';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { currentUserRole, setCurrentUserRole } = useBlockchain();

  const navItems = [
    { 
      role: UserRole.DASHBOARD, 
      label: 'Dashboard', 
      path: "M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" 
    },
    { 
      role: UserRole.FARMER, 
      label: 'Farmer Collection', 
      path: "M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" 
    },
    { 
      role: UserRole.PROCESSOR, 
      label: 'Processing Unit', 
      path: "M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" 
    },
    { 
      role: UserRole.LAB, 
      label: 'Quality Lab', 
      path: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" 
    },
    { 
      role: UserRole.CONSUMER, 
      label: 'Consumer Scan', 
      path: "M12 4v1m6 11h2m-6 0h-2v4h2v-4zM5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" 
    }
  ];

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-50 font-sans">
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-72 bg-emerald-900 text-emerald-50 flex-shrink-0 flex flex-col shadow-xl z-20">
        <div className="p-6 border-b border-emerald-800 flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-400 rounded-lg flex items-center justify-center text-emerald-900 shadow-lg">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-white">VedaChain</h1>
            <p className="text-xs text-emerald-400 font-medium tracking-wider uppercase">Ayurvedic Traceability</p>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {navItems.map((item) => (
            <button
              key={item.role}
              onClick={() => setCurrentUserRole(item.role)}
              className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all duration-200 group
                ${currentUserRole === item.role 
                  ? 'bg-emerald-800 text-white shadow-md border border-emerald-700/50' 
                  : 'text-emerald-300 hover:bg-emerald-800/50 hover:text-white'}`}
            >
              <svg 
                className={`w-5 h-5 transition-colors ${currentUserRole === item.role ? 'text-emerald-400' : 'text-emerald-500 group-hover:text-emerald-400'}`} 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.path} />
              </svg>
              <span className="font-medium">{item.label}</span>
              {currentUserRole === item.role && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]" />
              )}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-emerald-800 bg-emerald-950/30">
          <div className="flex items-center gap-3 px-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
            <div className="text-xs">
              <p className="text-emerald-200 font-medium">Network Status: Online</p>
              <p className="text-emerald-600 mt-0.5">VedaNet Mainnet v1.0</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto h-screen bg-gray-50/50">
        <div className="max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
};