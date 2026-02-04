
import React, { useState } from 'react';
import { Plus, LayoutDashboard, FileText, Globe, Box, Database, TrendingUp, AlertCircle, CheckCircle2, ChevronRight, Download } from 'lucide-react';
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
    { label: 'Total Rooms', value: '1,240', icon: Box, color: 'text-blue-600' },
    { label: 'Market Reach', value: '12 Countries', icon: Globe, color: 'text-purple-600' },
  ];

  if (isAdding) {
    return (
      <div className="p-6 max-w-7xl mx-auto">
        <button 
          onClick={() => setIsAdding(false)}
          className="mb-6 flex items-center gap-2 text-slate-600 hover:text-blue-600 font-medium"
        >
          <ChevronRight className="rotate-180" size={20} />
          Back to Dashboard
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
          <button className="w-full flex items-center gap-3 px-3 py-2 text-blue-700 bg-blue-50 rounded-lg font-medium">
            <LayoutDashboard size={20} />
            Dashboard
          </button>
          <button className="w-full flex items-center gap-3 px-3 py-2 text-slate-600 hover:bg-slate-50 rounded-lg">
            <FileText size={20} />
            Agreements
          </button>
          <button className="w-full flex items-center gap-3 px-3 py-2 text-slate-600 hover:bg-slate-50 rounded-lg">
            <Globe size={20} />
            Market Connect
          </button>
          <button className="w-full flex items-center gap-3 px-3 py-2 text-slate-600 hover:bg-slate-50 rounded-lg">
            <Database size={20} />
            Connectivity
          </button>
        </div>
      </aside>

      {/* Content */}
      <div className="flex-1 p-6 md:p-10">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-800">Intranet Dashboard</h1>
            <p className="text-slate-500">Manage your hotel inventory and contracts</p>
          </div>
          <button 
            onClick={() => setIsAdding(true)}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-semibold shadow-md transition-all active:scale-95"
          >
            <Plus size={20} />
            New Contract
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {stats.map((stat, i) => (
            <div key={i} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
              <div className={`p-3 rounded-lg bg-slate-50 ${stat.color}`}>
                <stat.icon size={24} />
              </div>
              <div>
                <p className="text-sm text-slate-500 font-medium">{stat.label}</p>
                <p className="text-2xl font-bold text-slate-800">{stat.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Recent Contracts Table */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex justify-between items-center">
            <h2 className="text-lg font-bold text-slate-800">Recent Agreements</h2>
            <button className="text-sm text-blue-600 font-semibold hover:underline flex items-center gap-1">
              View all
              <ChevronRight size={16} />
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50 text-slate-400 text-xs font-bold uppercase tracking-wider">
                  <th className="px-6 py-4">Hotel Name</th>
                  <th className="px-6 py-4">Market</th>
                  <th className="px-6 py-4">Currency</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {hotels.map(hotel => (
                  <tr key={hotel.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-slate-800">{hotel.hotelName}</td>
                    <td className="px-6 py-4 text-slate-500">{hotel.market}</td>
                    <td className="px-6 py-4 text-slate-500">{hotel.currency}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                        hotel.status === 'Active' ? 'bg-green-100 text-green-700' : 
                        hotel.status === 'Draft' ? 'bg-orange-100 text-orange-700' : 'bg-slate-100 text-slate-700'
                      }`}>
                        {hotel.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-3">
                        <button className="text-blue-600 hover:text-blue-800"><Download size={18} /></button>
                        <button className="text-slate-400 hover:text-slate-600"><Plus size={18} className="rotate-45" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminView;
