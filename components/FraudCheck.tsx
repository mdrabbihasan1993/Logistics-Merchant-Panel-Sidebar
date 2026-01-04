
import React, { useState } from 'react';
import { Search, ShieldAlert, ShieldCheck, RefreshCw, AlertTriangle } from 'lucide-react';
import { analyzeFraudPotential } from '../services/geminiService';

export const FraudCheck: React.FC = () => {
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleCheck = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone) return;
    
    setLoading(true);
    // Simulated history for demo - in real app, fetch from your DB
    const dummyHistory = "3 previous orders: 1 Delivered, 2 Refused by customer at doorstep. Reported for aggressive behavior to rider.";
    const analysis = await analyzeFraudPotential(phone, dummyHistory);
    setResult(analysis);
    setLoading(false);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-[#1a3762]">AI Fraud Guard</h1>
        <p className="text-slate-500">Check customer phone numbers against our global delivery database to minimize return risks.</p>
      </div>

      <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-xl">
        <form onSubmit={handleCheck} className="relative mb-8">
          <input 
            type="tel" 
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Enter customer phone number (e.g. 01712345678)" 
            className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-5 text-lg font-medium focus:border-[#1a3762] outline-none transition-all pl-14"
          />
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" size={24} />
          <button 
            disabled={loading}
            className="absolute right-3 top-1/2 -translate-y-1/2 bg-[#1a3762] text-white px-6 py-3 rounded-xl font-bold hover:bg-[#122a4d] transition-all disabled:opacity-50"
          >
            {loading ? <RefreshCw className="animate-spin" size={20} /> : 'Scan Now'}
          </button>
        </form>

        {result && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className={`p-6 rounded-2xl flex items-start gap-4 mb-6 ${
              result.riskLevel === 'High' ? 'bg-red-50 text-red-700' : 
              result.riskLevel === 'Medium' ? 'bg-orange-50 text-orange-700' : 'bg-green-50 text-green-700'
            }`}>
              {result.riskLevel === 'High' ? <ShieldAlert size={32} /> : 
               result.riskLevel === 'Medium' ? <AlertTriangle size={32} /> : <ShieldCheck size={32} />}
              <div>
                <h3 className="font-bold text-lg">Risk Assessment: {result.riskLevel}</h3>
                <p className="text-sm opacity-90">{result.reasoning}</p>
              </div>
              <div className="ml-auto flex flex-col items-center">
                <span className="text-2xl font-black">{result.trustScore}%</span>
                <span className="text-[10px] font-bold uppercase">Trust Score</span>
              </div>
            </div>

            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
              <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-3">Recommendation</h4>
              <p className="text-slate-700 font-medium leading-relaxed italic">
                "{result.recommendation}"
              </p>
            </div>
          </div>
        )}

        {!result && !loading && (
          <div className="grid grid-cols-3 gap-4">
            {[
              { label: 'Real-time Scan', desc: 'Checks live logs' },
              { label: 'Network Wide', desc: 'Across all merchants' },
              { label: 'Smart Filtering', desc: 'AI pattern analysis' }
            ].map((feature, i) => (
              <div key={i} className="text-center p-4">
                <div className="text-[13px] font-bold text-slate-800">{feature.label}</div>
                <div className="text-[11px] text-slate-400">{feature.desc}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
