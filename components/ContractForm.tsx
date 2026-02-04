
import React, { useState, useRef } from 'react';
import { HotelContract, RoomDescription } from '../types';
import { Save, AlertCircle, FileText, Bed, Sparkles, Loader2, X, Plus } from 'lucide-react';
import { hotelApi } from '../api/hotelApi';

interface ContractFormProps {
  onSubmit: (hotel: HotelContract) => void;
}

const ContractForm: React.FC<ContractFormProps> = ({ onSubmit }) => {
  const [isScanning, setIsScanning] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [formData, setFormData] = useState<Partial<HotelContract>>({
    hotelName: '', address: '', phone: '', category: 4,
    market: 'All Markets', currency: 'MAD', mealPlan: 'All-inclusive',
    status: 'Draft', rooms: []
  });

  const handleScanImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsScanning(true);
    try {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64Data = (reader.result as string).split(',')[1];
        
        // APPEL API FRONTEND (Qui délègue au Backend IA)
        const result = await hotelApi.scanWithAI(base64Data, file.type);
        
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
            description: r.description || 'Extracted via AI Backend',
            occupancy: { min: 1, max: 3, adults: { min: 1, max: 3 }, children: { min: 0, max: 2 } },
            rates: [{
              from: '2026-01-01', to: '2026-12-31',
              basicRate: r.basicRate || 0, sglSupp: 0,
              thirdAdultReduct: 0, releasePeriod: 7
            }]
          })) || prev.rooms
        }));
        setIsScanning(false);
      };
      reader.readAsDataURL(file);
    } catch (error) {
      console.error("AI Scan failed:", error);
      setIsScanning(false);
      alert("Error processing document via backend.");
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
    <div className="bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden">
      <div className="bg-slate-900 p-8 text-white flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold flex items-center gap-3">
            <FileText className="text-blue-400" /> Contract Registration
          </h2>
          <p className="text-slate-400 mt-1">Full-stack processing via Node.js API</p>
        </div>
        <div>
          <input type="file" accept="image/*" className="hidden" ref={fileInputRef} onChange={handleScanImage} />
          <button 
            type="button" disabled={isScanning} onClick={() => fileInputRef.current?.click()}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all shadow-lg ${
              isScanning ? 'bg-slate-800 text-slate-400 cursor-not-allowed' : 'bg-blue-600 text-white hover:scale-105'
            }`}
          >
            {isScanning ? <><Loader2 className="animate-spin" size={20} /> Processing...</> : <><Sparkles size={20} /> AI Scan (Backend)</>}
          </button>
        </div>
      </div>

      <form onSubmit={handleFinalSubmit} className="p-8 space-y-10">
        <section>
          <div className="flex items-center gap-2 mb-6 pb-2 border-b border-slate-100">
            <AlertCircle size={20} className="text-blue-600" />
            <h3 className="font-bold text-slate-800 uppercase tracking-wider text-sm">General Details</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase">Hotel Name</label>
              <input type="text" required className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg" value={formData.hotelName} onChange={e => setFormData({...formData, hotelName: e.target.value})} />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase">Category</label>
              <select className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg" value={formData.category} onChange={e => setFormData({...formData, category: parseInt(e.target.value)})}>
                {[1,2,3,4,5].map(s => <option key={s} value={s}>{s} Stars</option>)}
              </select>
            </div>
          </div>
        </section>

        <section className="bg-slate-50 p-6 rounded-2xl">
          <div className="flex items-center gap-2 mb-6">
            <Bed size={20} className="text-blue-600" />
            <h3 className="font-bold text-slate-800 uppercase tracking-wider text-sm">Inventory</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {formData.rooms?.map((room, idx) => (
              <div key={idx} className="bg-white p-3 rounded-lg border flex justify-between items-center shadow-sm">
                <span className="font-bold">{room.type}</span>
                <button type="button" onClick={() => setFormData(p => ({...p, rooms: p.rooms?.filter((_, i) => i !== idx)}))}><X size={16} className="text-red-500"/></button>
              </div>
            ))}
            {formData.rooms?.length === 0 && <p className="text-slate-400 italic text-sm">No rooms added yet. Use AI scan to auto-fill.</p>}
          </div>
        </section>

        <div className="flex justify-end pt-6 border-t border-slate-100">
          <button type="submit" className="px-10 py-3 bg-slate-900 text-white rounded-xl font-bold shadow-lg hover:bg-blue-600 transition-all">
            <Save size={20} className="inline mr-2" /> Commit to Database
          </button>
        </div>
      </form>
    </div>
  );
};

export default ContractForm;
