
import React, { useState, useEffect } from 'react';
import { User, Settings, Search, Hotel, Loader2 } from 'lucide-react';
import CustomerView from './components/CustomerView';
import AdminView from './components/AdminView';
import { HotelContract, ViewMode } from './types';
import { hotelApi } from './api/hotelApi';

const App: React.FC = () => {
  const [viewMode, setViewMode] = useState<ViewMode>('CUSTOMER');
  const [hotels, setHotels] = useState<HotelContract[]>([]);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await hotelApi.fetchAll();
        setHotels(data);
      } catch (e) {
        console.error("Initialization failed");
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  const handleAddHotel = async (newHotel: HotelContract) => {
    setSyncing(true);
    try {
      const saved = await hotelApi.save(newHotel);
      setHotels(prev => [saved, ...prev]);
    } finally {
      setSyncing(false);
    }
  };

  if (loading) {
    return (
      <div className="h-screen w-full flex flex-col items-center justify-center bg-slate-50">
        <Loader2 className="animate-spin text-blue-600 mb-4" size={48} />
        <p className="text-slate-500 font-medium animate-pulse">Initializing Stay Engine...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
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
                <Search size={18} /> Booking
              </button>
              <button 
                onClick={() => setViewMode('ADMIN')}
                className={`flex items-center gap-2 px-3 py-2 rounded-md transition-colors ${viewMode === 'ADMIN' ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-50'}`}
              >
                <Settings size={18} /> Intranet
              </button>
            </div>
            <div className="flex items-center gap-4">
              {syncing && (
                <div className="flex items-center gap-2 text-xs font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-full animate-pulse">
                  <Loader2 size={12} className="animate-spin" /> Syncing...
                </div>
              )}
              <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 border border-slate-300">
                <User size={18} />
              </div>
            </div>
          </div>
        </div>
      </nav>
      <main className="flex-1 bg-slate-50">
        {viewMode === 'CUSTOMER' ? <CustomerView hotels={hotels.filter(h => h.status === 'Active')} /> : <AdminView hotels={hotels} onAddHotel={handleAddHotel} />}
      </main>
      <footer className="bg-white border-t border-slate-200 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center text-slate-500 text-sm">
          &copy; {new Date().getFullYear()} Stay International. Modular Node.js Architecture.
        </div>
      </footer>
    </div>
  );
};

export default App;
