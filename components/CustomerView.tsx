
import React, { useState } from 'react';
import { Search, MapPin, Star, Calendar, Users, ArrowRight } from 'lucide-react';
import { HotelContract } from '../types';

interface CustomerViewProps {
  hotels: HotelContract[];
}

const CustomerView: React.FC<CustomerViewProps> = ({ hotels }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredHotels = hotels.filter(h => 
    h.hotelName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    h.address.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="pb-12">
      {/* Hero Search Section */}
      <div className="relative bg-blue-700 h-[400px] flex flex-col items-center justify-center text-white px-4">
        <div className="absolute inset-0 overflow-hidden">
          <img 
            src="https://picsum.photos/id/10/1600/900" 
            className="w-full h-full object-cover opacity-40 grayscale-[0.2]"
            alt="Hero Background"
          />
        </div>
        
        <div className="relative z-10 max-w-4xl w-full text-center mb-8">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-lg">Find your next stay</h1>
          <p className="text-xl opacity-90">Search deals on hotels, homes, and much more...</p>
        </div>

        <div className="relative z-10 max-w-5xl w-full bg-white rounded-xl shadow-2xl p-4 flex flex-col md:flex-row gap-4 -mb-32">
          <div className="flex-1 flex items-center gap-3 border border-slate-200 rounded-lg p-3">
            <Search className="text-slate-400" />
            <input 
              type="text" 
              placeholder="Where are you going?" 
              className="w-full bg-transparent outline-none text-slate-800"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="w-full md:w-48 flex items-center gap-3 border border-slate-200 rounded-lg p-3">
            <Calendar className="text-slate-400" />
            <span className="text-slate-600 text-sm">Dates</span>
          </div>
          <div className="w-full md:w-48 flex items-center gap-3 border border-slate-200 rounded-lg p-3">
            <Users className="text-slate-400" />
            <span className="text-slate-600 text-sm">Occupancy</span>
          </div>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-all shadow-lg active:scale-95">
            Search
          </button>
        </div>
      </div>

      {/* Results Section */}
      <div className="max-w-7xl mx-auto px-4 pt-24 mt-12">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-slate-800">Available Properties ({filteredHotels.length})</h2>
          <div className="flex gap-2">
            <span className="text-sm text-slate-500">Sort by:</span>
            <select className="text-sm font-medium text-blue-600 bg-transparent outline-none cursor-pointer">
              <option>Popularity</option>
              <option>Price (Low to High)</option>
              <option>Stars</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredHotels.map(hotel => (
            <div key={hotel.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl transition-shadow group flex flex-col h-full">
              <div className="relative h-64">
                <img 
                  src={hotel.image} 
                  alt={hotel.hotelName}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-white px-2 py-1 rounded-md text-sm font-bold text-slate-800 flex items-center gap-1 shadow-md">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  {hotel.category}
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-xl font-bold text-slate-800 mb-2">{hotel.hotelName}</h3>
                <div className="flex items-start gap-2 text-slate-500 text-sm mb-4">
                  <MapPin size={16} className="shrink-0 mt-0.5" />
                  <span>{hotel.address}</span>
                </div>
                
                <div className="mt-auto pt-4 border-t border-slate-50 flex items-center justify-between">
                  <div>
                    <span className="block text-xs text-slate-400 uppercase tracking-wider font-semibold">Starting from</span>
                    <span className="text-2xl font-bold text-blue-600">{hotel.rooms[0]?.rates[0]?.basicRate || '0'} {hotel.currency}</span>
                    <span className="text-slate-400 text-xs ml-1">/night</span>
                  </div>
                  <button className="bg-slate-900 text-white p-3 rounded-full hover:bg-blue-600 transition-colors">
                    <ArrowRight size={20} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CustomerView;
