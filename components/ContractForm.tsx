
import React, { useState, useRef } from 'react';
import { HotelContract, RoomDescription, RatePeriod } from '../types';
// Added Plus and Database icons which were missing from the lucide-react import
import { Save, AlertCircle, FileText, DollarSign, Bed, Calendar, Camera, Sparkles, Loader2, X, Plus, Database } from 'lucide-react';
import { GoogleGenAI, Type } from "@google/genai";

interface ContractFormProps {
  onSubmit: (hotel: HotelContract) => void;
}

const ContractForm: React.FC<ContractFormProps> = ({ onSubmit }) => {
  const [isScanning, setIsScanning] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [formData, setFormData] = useState<Partial<HotelContract>>({
    hotelName: '',
    address: '',
    phone: '',
    category: 4,
    market: 'All Markets',
    currency: 'MAD',
    mealPlan: 'All-inclusive',
    status: 'Draft',
    rooms: []
  });

  const [currentRoom, setCurrentRoom] = useState<Partial<RoomDescription>>({
    type: 'Standard Room',
    description: '',
    occupancy: { min: 1, max: 3, adults: { min: 1, max: 3 }, children: { min: 0, max: 2 } },
    rates: []
  });

  const [currentRate, setCurrentRate] = useState<RatePeriod>({
    from: '',
    to: '',
    basicRate: 0,
    sglSupp: 0,
    thirdAdultReduct: 0,
    releasePeriod: 0
  });

  const handleScanImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsScanning(true);
    try {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64Data = (reader.result as string).split(',')[1];
        
        // Initializing GoogleGenAI client with the API key from process.env
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const response = await ai.models.generateContent({
          model: 'gemini-3-flash-preview',
          // Simplified contents structure to match recommended guidelines
          contents: {
            parts: [
              { inlineData: { data: base64Data, mimeType: file.type } },
              { text: "Extract all hotel contract details from this image. Focus on Hotel Name, Category, Address, Phone, Currency, Market, and Room Types with their rates if available. If specific dates for rates aren't clear, use 2026-01-01 to 2026-12-31 as default." }
            ]
          },
          config: {
            responseMimeType: "application/json",
            // Fixed responseSchema: property definitions must be objects specifying the type
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                hotelName: { type: Type.STRING },
                address: { type: Type.STRING },
                phone: { type: Type.STRING },
                category: { type: Type.INTEGER },
                currency: { type: Type.STRING },
                market: { type: Type.STRING },
                mealPlan: { type: Type.STRING },
                rooms: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      type: { type: Type.STRING },
                      description: { type: Type.STRING },
                      basicRate: { type: Type.NUMBER },
                    },
                    required: ["type", "basicRate"]
                  }
                }
              },
              required: ["hotelName", "address"]
            }
          }
        });

        // Using the response.text property directly as recommended
        const result = JSON.parse(response.text || '{}');
        
        setFormData(prev => ({
          ...prev,
          hotelName: result.hotelName || prev.hotelName,
          address: result.address || prev.address,
          phone: result.phone || prev.phone,
          category: result.category || prev.category,
          currency: result.currency || prev.currency,
          market: result.market || prev.market,
          mealPlan: result.mealPlan || prev.mealPlan,
          rooms: result.rooms?.map((r: any) => ({
            type: r.type,
            description: r.description || 'Auto-extracted',
            occupancy: { min: 1, max: 3, adults: { min: 1, max: 3 }, children: { min: 0, max: 2 } },
            rates: [{
              from: '2026-01-01',
              to: '2026-12-31',
              basicRate: r.basicRate || 0,
              sglSupp: 0,
              thirdAdultReduct: 0,
              releasePeriod: 7
            }]
          })) || prev.rooms
        }));
        setIsScanning(false);
      };
      reader.readAsDataURL(file);
    } catch (error) {
      console.error("AI Scan failed:", error);
      setIsScanning(false);
      alert("Could not read the contract image. Please enter details manually.");
    }
  };

  const handleAddRoom = () => {
    if (currentRoom.type && currentRoom.description) {
      setFormData(prev => ({
        ...prev,
        rooms: [...(prev.rooms || []), { ...currentRoom, rates: [currentRate] } as RoomDescription]
      }));
      setCurrentRoom({ type: '', description: '', occupancy: { min: 1, max: 3, adults: { min: 1, max: 3 }, children: { min: 0, max: 2 } }, rates: [] });
    }
  };

  const handleFinalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalHotel: HotelContract = {
      id: Math.random().toString(36).substr(2, 9),
      hotelName: formData.hotelName || 'New Hotel',
      address: formData.address || 'Address missing',
      phone: formData.phone || '',
      category: formData.category || 4,
      market: formData.market || 'All Markets',
      currency: formData.currency || 'MAD',
      mealPlan: formData.mealPlan || 'Half Board',
      status: 'Active',
      image: `https://picsum.photos/seed/${Math.random()}/800/600`,
      rooms: formData.rooms || []
    };
    onSubmit(finalHotel);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-slate-900 p-8 text-white flex justify-between items-center relative overflow-hidden">
        {/* Decorative pattern */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
        
        <div className="relative z-10">
          <h2 className="text-2xl font-bold flex items-center gap-3">
            <FileText className="text-blue-400" />
            Accommodation Agreement
          </h2>
          <p className="text-slate-400 mt-1">Populate fields manually or use AI to scan your physical contract.</p>
        </div>

        <div className="relative z-10">
          <input 
            type="file" 
            accept="image/*" 
            className="hidden" 
            ref={fileInputRef}
            onChange={handleScanImage}
          />
          <button 
            type="button"
            disabled={isScanning}
            onClick={() => fileInputRef.current?.click()}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all shadow-lg ${
              isScanning 
              ? 'bg-slate-800 text-slate-400 cursor-not-allowed' 
              : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:scale-105 active:scale-95'
            }`}
          >
            {isScanning ? (
              <>
                <Loader2 className="animate-spin" size={20} />
                Analyzing Contract...
              </>
            ) : (
              <>
                <Sparkles size={20} />
                Scan Contract Photo
              </>
            )}
          </button>
        </div>
      </div>

      <form onSubmit={handleFinalSubmit} className="p-8 space-y-10">
        {isScanning && (
          <div className="bg-blue-50 border border-blue-100 p-6 rounded-2xl flex items-center gap-6 animate-pulse">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <Sparkles className="text-blue-600" />
            </div>
            <div>
              <h4 className="font-bold text-blue-900">AI Engine is processing...</h4>
              <p className="text-sm text-blue-700">Reading text, extracting rates, and detecting categories from your upload.</p>
            </div>
          </div>
        )}

        {/* Section 1: General Info */}
        <section>
          <div className="flex items-center gap-2 mb-6 pb-2 border-b border-slate-100">
            <AlertCircle size={20} className="text-blue-600" />
            <h3 className="font-bold text-slate-800 uppercase tracking-wider text-sm">General Information</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase">Hotel Name</label>
              <input 
                type="text" 
                required
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:border-blue-500 transition-colors"
                value={formData.hotelName}
                onChange={e => setFormData({...formData, hotelName: e.target.value})}
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase">Phone No.</label>
              <input 
                type="text" 
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:border-blue-500 transition-colors"
                value={formData.phone}
                onChange={e => setFormData({...formData, phone: e.target.value})}
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase">Category (Stars)</label>
              <select 
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:border-blue-500 transition-colors cursor-pointer"
                value={formData.category}
                onChange={e => setFormData({...formData, category: parseInt(e.target.value)})}
              >
                {[1,2,3,4,5].map(s => <option key={s} value={s}>{s} Stars</option>)}
              </select>
            </div>
            <div className="md:col-span-3 space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase">Full Address</label>
              <textarea 
                rows={2}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:border-blue-500 transition-colors"
                value={formData.address}
                onChange={e => setFormData({...formData, address: e.target.value})}
              ></textarea>
            </div>
          </div>
        </section>

        {/* Section 2: Financials & Market */}
        <section>
          <div className="flex items-center gap-2 mb-6 pb-2 border-b border-slate-100">
            <DollarSign size={20} className="text-blue-600" />
            <h3 className="font-bold text-slate-800 uppercase tracking-wider text-sm">Market & Financials</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase">Target Market</label>
              <input 
                type="text" 
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:border-blue-500"
                placeholder="e.g. All Markets, B2C, GCC"
                value={formData.market}
                onChange={e => setFormData({...formData, market: e.target.value})}
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase">Currency</label>
              <select 
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:border-blue-500"
                value={formData.currency}
                onChange={e => setFormData({...formData, currency: e.target.value})}
              >
                <option value="MAD">MAD</option>
                <option value="EUR">EUR</option>
                <option value="USD">USD</option>
                <option value="GBP">GBP</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase">Meal Plan</label>
              <select 
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:border-blue-500"
                value={formData.mealPlan}
                onChange={e => setFormData({...formData, mealPlan: e.target.value})}
              >
                <option value="Room Only">Room Only</option>
                <option value="Bed & Breakfast">Bed & Breakfast</option>
                <option value="Half Board">Half Board</option>
                <option value="Full Board">Full Board</option>
                <option value="All-inclusive">All-inclusive</option>
              </select>
            </div>
          </div>
        </section>

        {/* Section 3: Room Description & Rates */}
        <section className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
          <div className="flex items-center gap-2 mb-6 pb-2 border-b border-slate-200">
            <Bed size={20} className="text-blue-600" />
            <h3 className="font-bold text-slate-800 uppercase tracking-wider text-sm">Room Definitions & Rates</h3>
          </div>
          
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">Room Type</label>
                <input 
                  type="text" 
                  className="w-full p-2.5 bg-white border border-slate-200 rounded-lg shadow-sm"
                  placeholder="e.g. Deluxe Garden View"
                  value={currentRoom.type}
                  onChange={e => setCurrentRoom({...currentRoom, type: e.target.value})}
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">Description</label>
                <input 
                  type="text" 
                  className="w-full p-2.5 bg-white border border-slate-200 rounded-lg shadow-sm"
                  placeholder="Bath/Shower, Balcony, etc."
                  value={currentRoom.description}
                  onChange={e => setCurrentRoom({...currentRoom, description: e.target.value})}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">Date From</label>
                <input 
                  type="date" 
                  className="w-full p-2.5 bg-white border border-slate-200 rounded-lg shadow-sm"
                  value={currentRate.from}
                  onChange={e => setCurrentRate({...currentRate, from: e.target.value})}
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">Date To</label>
                <input 
                  type="date" 
                  className="w-full p-2.5 bg-white border border-slate-200 rounded-lg shadow-sm"
                  value={currentRate.to}
                  onChange={e => setCurrentRate({...currentRate, to: e.target.value})}
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">Basic Rate</label>
                <input 
                  type="number" 
                  className="w-full p-2.5 bg-white border border-slate-200 rounded-lg shadow-sm"
                  value={currentRate.basicRate}
                  onChange={e => setCurrentRate({...currentRate, basicRate: parseInt(e.target.value)})}
                />
              </div>
              <div className="space-y-1 flex items-end">
                <button 
                  type="button"
                  onClick={handleAddRoom}
                  className="w-full bg-slate-800 text-white px-4 py-2.5 rounded-lg hover:bg-slate-700 transition-all flex items-center justify-center gap-2 text-sm font-bold shadow-md active:scale-95"
                >
                  <Plus size={16} /> Add to Contract
                </button>
              </div>
            </div>

            {formData.rooms && formData.rooms.length > 0 && (
              <div className="mt-6 border-t border-slate-200 pt-6">
                <h4 className="text-sm font-bold text-slate-600 mb-4 flex items-center gap-2">
                  <Database size={16} />
                  Contract Inventory:
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {formData.rooms.map((room, idx) => (
                    <div key={idx} className="bg-white p-4 rounded-xl border border-slate-200 flex justify-between items-center group relative shadow-sm hover:border-blue-200 transition-all">
                      <div>
                        <span className="font-bold text-slate-800">{room.type}</span>
                        <p className="text-xs text-slate-500">{room.description}</p>
                      </div>
                      <div className="text-right">
                        <span className="font-bold text-blue-600">{room.rates[0]?.basicRate} {formData.currency}</span>
                        <p className="text-[10px] text-slate-400">Validity: {room.rates[0]?.from} to {room.rates[0]?.to}</p>
                      </div>
                      <button 
                        type="button"
                        onClick={() => setFormData(prev => ({ ...prev, rooms: prev.rooms?.filter((_, i) => i !== idx) }))}
                        className="absolute -top-2 -right-2 w-6 h-6 bg-red-50 text-red-600 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity border border-red-100 shadow-sm"
                      >
                        <X size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Action Buttons */}
        <div className="flex justify-end gap-4 pt-6 border-t border-slate-100">
          <button 
            type="button"
            className="px-6 py-3 rounded-xl border border-slate-200 font-bold text-slate-600 hover:bg-slate-50 transition-colors"
          >
            Save Draft
          </button>
          <button 
            type="submit"
            className="px-10 py-3 bg-blue-600 text-white rounded-xl font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 hover:shadow-xl transition-all flex items-center gap-2 active:scale-95"
          >
            <Save size={20} />
            Finalize & Activate Contract
          </button>
        </div>
      </form>
    </div>
  );
};

export default ContractForm;
