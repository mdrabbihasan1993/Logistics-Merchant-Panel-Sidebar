
import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  AreaChart, Area 
} from 'recharts';
import { 
  Package, TrendingUp, CheckCircle, Clock, 
  ChevronRight, ArrowUpRight, ArrowDownRight, Inbox
} from 'lucide-react';

// Data cleared as requested
const data: any[] = [];

const StatCard = ({ title, value, change, icon: Icon, color }: any) => (
  <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
    <div className="flex justify-between items-start mb-4">
      <div className={`p-2 rounded-xl bg-${color}-50 text-${color}-600`}>
        <Icon size={24} />
      </div>
      <span className={`flex items-center text-xs font-bold ${change.startsWith('+') ? 'text-green-500' : change.startsWith('-') ? 'text-red-500' : 'text-slate-400'}`}>
        {change}
        {change !== '0%' && (change.startsWith('+') ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />)}
      </span>
    </div>
    <h3 className="text-slate-500 text-sm font-medium mb-1">{title}</h3>
    <p className="text-2xl font-bold text-slate-800">{value}</p>
  </div>
);

const EmptyState = ({ message }: { message: string }) => (
  <div className="flex flex-col items-center justify-center h-full py-12 text-slate-400">
    <Inbox size={48} strokeWidth={1} className="mb-4 opacity-20" />
    <p className="text-sm font-medium italic">{message}</p>
  </div>
);

export const DashboardView: React.FC = () => {
  const recentShipments: any[] = [];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#1a3762]">Welcome back, merchant!</h1>
          <p className="text-slate-500">Here's what's happening with your store today.</p>
        </div>
        <button className="bg-[#1a3762] text-white px-5 py-2.5 rounded-xl font-semibold flex items-center gap-2 hover:bg-[#122a4d] transition-colors shadow-lg shadow-blue-900/10">
          <Package size={18} />
          Create Shipment
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Parcels" value="0" change="0%" icon={Package} color="blue" />
        <StatCard title="Total Revenue" value="৳0" change="0%" icon={TrendingUp} color="orange" />
        <StatCard title="Delivered" value="0" change="0%" icon={CheckCircle} color="green" />
        <StatCard title="Pending" value="0" change="0%" icon={Clock} color="amber" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm min-h-[400px] flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h2 className="font-bold text-slate-800">Order Volume</h2>
            <select className="text-sm bg-slate-50 border-none rounded-lg px-3 py-1 text-slate-500 font-medium" disabled>
              <option>Last 7 Days</option>
            </select>
          </div>
          <div className="flex-1 w-full">
            {data.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                  <Tooltip 
                    cursor={{fill: '#f8fafc'}}
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar dataKey="orders" fill="#1a3762" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <EmptyState message="No order data to display" />
            )}
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm min-h-[400px] flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h2 className="font-bold text-slate-800">Revenue Analysis</h2>
            <button className="text-xs font-bold text-slate-300 flex items-center gap-1 cursor-default" disabled>
              View Details <ChevronRight size={14} />
            </button>
          </div>
          <div className="flex-1 w-full">
            {data.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ff751f" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#ff751f" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                  <Tooltip 
                     contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Area type="monotone" dataKey="revenue" stroke="#ff751f" fillOpacity={1} fill="url(#colorRevenue)" strokeWidth={3} />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <EmptyState message="No revenue trends available" />
            )}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-50 flex justify-between items-center">
          <h2 className="font-bold text-slate-800">Recent Shipments</h2>
          <button className="text-sm font-semibold text-slate-300 cursor-default" disabled>View All</button>
        </div>
        <div className="overflow-x-auto min-h-[200px]">
          {recentShipments.length > 0 ? (
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50 text-slate-400 text-[11px] font-bold uppercase tracking-wider">
                  <th className="px-6 py-4">Parcel ID</th>
                  <th className="px-6 py-4">Customer</th>
                  <th className="px-6 py-4">Destination</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50 text-[13px]">
                {recentShipments.map((item, i) => (
                  <tr key={i} className="hover:bg-slate-50/50 transition-colors cursor-pointer group">
                    <td className="px-6 py-4 font-bold text-[#1a3762]">{item.id}</td>
                    <td className="px-6 py-4 font-medium">{item.name}</td>
                    <td className="px-6 py-4 text-slate-500">{item.loc}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-tighter bg-${item.color}-50 text-${item.color}-600`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right font-bold">{item.amt}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="py-12">
              <EmptyState message="No recent shipments found" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
