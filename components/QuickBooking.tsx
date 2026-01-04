
import React, { useState } from 'react';
import { User, Phone, MapPin, DollarSign, Send, CheckCircle } from 'lucide-react';

export const QuickBooking: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-center p-12 animate-in zoom-in duration-300">
        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6 shadow-xl shadow-green-100">
          <CheckCircle size={40} />
        </div>
        <h2 className="text-2xl font-bold text-[#1a3762] mb-2">Booking Successful!</h2>
        <p className="text-slate-500 max-w-sm mb-8">Your shipment request has been received. Our rider will arrive shortly for pickup.</p>
        <button 
          onClick={() => setSubmitted(false)}
          className="bg-[#1a3762] text-white px-8 py-3 rounded-xl font-bold hover:bg-[#122a4d] transition-all"
        >
          Book Another Parcel
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-4 mb-8">
        <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-2xl flex items-center justify-center shadow-sm">
          <Send size={24} />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-[#1a3762]">Quick Booking</h1>
          <p className="text-slate-500">Fill in the details to schedule a new delivery.</p>
        </div>
      </div>

      <form 
        onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm space-y-6">
          <h3 className="font-bold text-slate-800 border-b border-slate-50 pb-4 flex items-center gap-2">
            <User size={18} className="text-[#ff751f]" /> Customer Information
          </h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Full Name</label>
              <div className="relative">
                <input type="text" placeholder="e.g. Tanvir Ahmed" className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-[#1a3762]/10 focus:border-[#1a3762] outline-none transition-all pl-10" required />
                <User className="absolute left-3.5 top-3.5 text-slate-300" size={16} />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Phone Number</label>
              <div className="relative">
                <input type="tel" placeholder="017XXXXXXXX" className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-[#1a3762]/10 focus:border-[#1a3762] outline-none transition-all pl-10" required />
                <Phone className="absolute left-3.5 top-3.5 text-slate-300" size={16} />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Area</label>
              <select className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-[#1a3762]/10 focus:border-[#1a3762] outline-none transition-all">
                <option>Select Delivery Area</option>
                <option>Dhaka City</option>
                <option>Sub-Dhaka</option>
                <option>Outside Dhaka</option>
              </select>
            </div>
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm space-y-6">
          <h3 className="font-bold text-slate-800 border-b border-slate-50 pb-4 flex items-center gap-2">
            <MapPin size={18} className="text-[#ff751f]" /> Shipment Details
          </h3>

          <div className="space-y-4">
            <div>
              <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Full Address</label>
              <textarea placeholder="House, Road, Apartment info..." className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-[#1a3762]/10 focus:border-[#1a3762] outline-none transition-all h-24 resize-none" required></textarea>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Collection (COD)</label>
                <div className="relative">
                  <input type="number" placeholder="0.00" className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-[#1a3762]/10 focus:border-[#1a3762] outline-none transition-all pl-10" required />
                  <DollarSign className="absolute left-3.5 top-3.5 text-slate-300" size={16} />
                </div>
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Weight (KG)</label>
                <input type="number" defaultValue="1" className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-[#1a3762]/10 focus:border-[#1a3762] outline-none transition-all" />
              </div>
            </div>

            <button type="submit" className="w-full bg-[#ff751f] text-white py-4 rounded-xl font-bold shadow-lg shadow-orange-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all">
              Confirm Shipment Request
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};
