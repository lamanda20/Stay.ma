
import React, { useState, useEffect } from 'react';
import { Layout, Building2, User, Settings, Search, Hotel, FileText, Plus, LogOut } from 'lucide-react';
import CustomerView from './components/CustomerView';
import AdminView from './components/AdminView';
import { HotelContract, ViewMode } from './types';
import { initialHotels } from './services/mockData';

const App: React.FC = () => {
  const [viewMode, setViewMode] = useState<ViewMode>('CUSTOMER');
  const [hotels, setHotels] = useState<HotelContract[]>(initialHotels);

  const addHotel = (newHotel: HotelContract) => {
    setHotels(prev => [newHotel, ...prev]);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Universal Top Navigation */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Hotel className="text-white w-6 h-6" />
              </div>
              <span className="text-xl font-bold tracking-tight text-slate-800">
                Stay<span className="text-blue-600">.</span>
              </span>
            </div>

            <div className="hidden md:flex items-center gap-6">
              <button 
                onClick={() => setViewMode('CUSTOMER')}
                className={`flex items-center gap-2 px-3 py-2 rounded-md transition-colors ${viewMode === 'CUSTOMER' ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-50'}`}
              >
                <Search size={18} />
                Booking
              </button>
              <button 
                onClick={() => setViewMode('ADMIN')}
                className={`flex items-center gap-2 px-3 py-2 rounded-md transition-colors ${viewMode === 'ADMIN' ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-50'}`}
              >
                <Settings size={18} />
                Intranet
              </button>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-600">
                <User size={18} />
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 bg-slate-50">
        {viewMode === 'CUSTOMER' ? (
          <CustomerView hotels={hotels.filter(h => h.status === 'Active')} />
        ) : (
          <AdminView hotels={hotels} onAddHotel={addHotel} />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center text-slate-500 text-sm">
          &copy; {new Date().getFullYear()} Stay International. All rights reserved. Professional Connectivity for Morocco & International Markets.
        </div>
      </footer>
    </div>
  );
};

export default App;
