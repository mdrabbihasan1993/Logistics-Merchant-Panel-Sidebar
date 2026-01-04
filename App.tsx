
import React, { useState } from 'react';
import { Menu } from 'lucide-react';
import { Sidebar } from './components/Sidebar';
import { TabName } from './types';

const App = () => {
  const [isOpen, setIsOpen] = useState(true);
  const [activeTab, setActiveTab] = useState<TabName>('Dashboard');

  return (
    <div className="flex h-screen bg-[#fcfcfc] font-sans overflow-hidden text-slate-800">
      <Sidebar 
        isOpen={isOpen} 
        setIsOpen={setIsOpen} 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
      />

      <main className="flex-1 overflow-y-auto relative p-4 md:p-8">
        {!isOpen && (
           <button 
             onClick={() => setIsOpen(true)}
             className="absolute top-6 left-6 p-2 bg-white border border-slate-200 text-[#1a3762] rounded-xl shadow-sm lg:hidden hover:bg-slate-50 transition-colors z-40"
           >
             <Menu size={20} />
           </button>
        )}
        
        <div className="max-w-7xl mx-auto h-full flex items-center justify-center">
          {/* Main content removed as requested */}
          <div className="text-slate-200 font-bold text-4xl select-none uppercase tracking-widest opacity-20">
            7ton Express
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
