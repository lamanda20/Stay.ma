
import React, { useState } from 'react';
import { Plus, LayoutDashboard, FileText, Globe, Box, Database, TrendingUp, AlertCircle, CheckCircle2, ChevronRight, Download, Server, RefreshCw } from 'lucide-react';
import { HotelContract } from '../types';
import ContractForm from './ContractForm';

interface AdminViewProps {
  hotels: HotelContract[];
  onAddHotel: (hotel: HotelContract) => void;
}

const AdminView: React.FC<AdminViewProps> = ({ hotels, onAddHotel }) => {
  const [isAdding, setIsAdding] = useState(false);

  const stats = [
    { label: 'Active Contracts', value: hotels.filter(h => h.status === 'Active').length, icon: CheckCircle2, color: 'text-green-600' },
    { label: 'Pending Drafts', value: hotels.filter(h => h.status === 'Draft').length, icon: AlertCircle, color: 'text-orange-600' },
    { label: 'Cloud Storage', value: 'Sync: OK', icon: Server, color: 'text-blue-600' },
    { label: 'Market Reach', value: 'Global', icon: Globe, color: 'text-purple-600' },
  ];

  if (isAdding) {
    return (
      <div className="p-6 max-w-7xl mx-auto">
        <button 
          onClick={() => setIsAdding(false)}
          className="mb-6 flex items-center gap-2 text-slate-600 hover:text-blue-600 font-medium group transition-all"
        >
          <ChevronRight className="rotate-180 transition-transform group-hover:-translate-x-1" size={20} />
          Back to Inventory
        </button>
        <ContractForm 
          onSubmit={(newHotel) => {
            onAddHotel(newHotel);
            setIsAdding(false);
          }} 
        />
      </div>
    );
  }

  return (
    <div className="flex min-h-[calc(100vh-64px)]">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 p-4 hidden md:block">
        <div className="space-y-1">
          <button className="w-full flex items-center gap-3 px-3 py-2 text-blue-700 bg-blue-50 rounded-lg font-medium transition-all">
            <LayoutDashboard size={20} />
            Dashboard
          </button>
          <button className="w-full flex items-center gap-3 px-3 py-2 text-slate-600 hover:bg-slate-50 rounded-lg transition-all">
            <FileText size={20} />
            Agreements
          </button>
          <button className="w-full flex items-center gap-3 px-3 py-2 text-slate-600 hover:bg-slate-50 rounded-lg transition-all">
            <Globe size={20} />
            Market Connect
          </button>
          <button className="w-full flex items-center gap-3 px-3 py-2 text-slate-600 hover:bg-slate-50 rounded-lg transition-all">
            <Database size={20} />
            Database
          </button>
        </div>
        
        <div className="mt-auto pt-6 border-t border-slate-100 px-3 absolute bottom-8 w-52">
          <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">
            System Status
          </div>
          <div className="flex items-center gap-2 text-xs text-green-600 font-medium">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            Connected to Cloud
          </div>
        </div>
      </aside>

      {/* Content */}
      <div className="flex-1 p-6 md:p-10">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-800 tracking-tight">Stay Intranet</h1>
            <p className="text-slate-500 flex items-center gap-1">
              Centralized Accommodation Management System
              <RefreshCw size={12} className="text-slate-300 ml-2" />
            </p>
          </div>
          <button 
            onClick={() => setIsAdding(true)}
            className="flex items-center gap-2 bg-slate-900 hover:bg-blue-600 text-white px-5 py-2.5 rounded-xl font-semibold shadow-lg shadow-slate-200 transition-all active:scale-95"
          >
            <Plus size={20} />
            Register New Contract
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {stats.map((stat, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow">
              <div className={`p-3 rounded-xl bg-slate-50 ${stat.color} border border-slate-100`}>
                <stat.icon size={24} />
              </div>
              <div>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">{stat.label}</p>
                <p className="text-2xl font-bold text-slate-800">{stat.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Recent Contracts Table */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
            <h2 className="text-lg font-bold text-slate-800">Master Agreements Table</h2>
            <div className="flex gap-2">
               <button className="text-xs bg-white border border-slate-200 px-3 py-1.5 rounded-lg font-bold text-slate-600 flex items-center gap-2 hover:bg-slate-50">
                 <Download size={14} /> Export CSV
               </button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50/80 text-slate-400 text-[10px] font-bold uppercase tracking-widest border-b border-slate-100">
                  <th className="px-6 py-4">Contract ID</th>
                  <th className="px-6 py-4">Property Name</th>
                  <th className="px-6 py-4">Market Category</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Inventory</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {hotels.map(hotel => (
                  <tr key={hotel.id} className="hover:bg-blue-50/30 transition-colors group">
                    <td className="px-6 py-4">
                      <code className="text-[11px] bg-slate-100 text-slate-600 px-2 py-1 rounded">#{hotel.id.toUpperCase()}</code>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-bold text-slate-800">{hotel.hotelName}</div>
                      <div className="text-[11px] text-slate-400 truncate max-w-[200px]">{hotel.address}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-slate-600">{hotel.market}</div>
                      <div className="text-[10px] text-slate-400 uppercase font-bold">{hotel.currency} Pricing</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider inline-flex items-center gap-1.5 ${
                        hotel.status === 'Active' ? 'bg-green-100 text-green-700' : 
                        hotel.status === 'Draft' ? 'bg-orange-100 text-orange-700' : 'bg-slate-100 text-slate-700'
                      }`}>
                        <div className={`w-1.5 h-1.5 rounded-full ${hotel.status === 'Active' ? 'bg-green-500' : 'bg-orange-500'}`} />
                        {hotel.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="text-sm font-bold text-slate-700">{hotel.rooms.length} Room Types</div>
                      <button className="text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity text-xs font-bold hover:underline mt-1">
                        Manage Rates
                      </button>
                    </td>
                  </tr>
                ))}
                {hotels.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center text-slate-400 italic">
                      No contracts found in the master database.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminView;
