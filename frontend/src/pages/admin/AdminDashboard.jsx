import { useState, useEffect } from 'react';
import { Users, IndianRupee, Calendar, MapPin, TrendingUp, Clock, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import api from '../../utils/api';

const AdminDashboard = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const { data } = await api.get('/admin/stats');
                setStats(data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    if (loading) return <div className="py-20 text-center text-slate-400 font-black uppercase tracking-[0.2em] animate-pulse">Analyzing System Performance...</div>;
    if (!stats) return <div className="py-20 text-center text-red-500 font-bold uppercase tracking-widest">Failed to load analytics</div>;

    const statCards = [
        { 
            title: 'Gross Revenue', 
            value: `₹${(stats.totalRevenue || 0).toLocaleString()}`, 
            icon: <IndianRupee size={24} />, 
            color: 'text-emerald-600', 
            bg: 'bg-emerald-50', 
            trend: stats.trends?.revenue?.value,
            isUp: stats.trends?.revenue?.isUp 
        },
        { 
            title: 'Active Bookings', 
            value: stats.totalBookings || 0, 
            icon: <Calendar size={24} />, 
            color: 'text-blue-600', 
            bg: 'bg-blue-50', 
            trend: stats.trends?.bookings?.value,
            isUp: stats.trends?.bookings?.isUp 
        },
        { 
            title: 'Total Members', 
            value: stats.totalUsers || 0, 
            icon: <Users size={24} />, 
            color: 'text-purple-600', 
            bg: 'bg-purple-50', 
            status: 'Verified' 
        },
        { 
            title: 'Listed Turfs', 
            value: stats.totalTurfs || 0, 
            icon: <MapPin size={24} />, 
            color: 'text-orange-600', 
            bg: 'bg-orange-50', 
            status: 'Active' 
        },
    ];

    return (
        <div className="py-8 space-y-10">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-4xl font-black text-slate-900 tracking-tight">System Performance</h1>
                    <p className="text-slate-500 font-medium">Monitoring accurate revenue and booking metrics</p>
                </div>
                <div className="flex items-center gap-2 bg-white px-5 py-3 rounded-2xl border border-slate-100 shadow-sm">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                    <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Live System Feed</span>
                </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {statCards.map((stat, i) => (
                    <div key={i} className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-slate-200/40 border border-slate-50 relative overflow-hidden group hover:scale-[1.02] transition-all duration-300">
                        <div className="flex justify-between items-start mb-6">
                            <div className={`p-4 rounded-2xl ${stat.bg} ${stat.color} shadow-inner`}>
                                {stat.icon}
                            </div>
                            {stat.trend ? (
                                <div className={`flex items-center gap-1 text-[10px] font-black uppercase tracking-widest ${stat.isUp ? 'text-emerald-600' : 'text-rose-600'}`}>
                                    {stat.isUp ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                                    {stat.trend}
                                </div>
                            ) : (
                                <div className="text-[10px] font-black uppercase tracking-widest text-slate-300">
                                    {stat.status}
                                </div>
                            )}
                        </div>
                        <div>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">{stat.title}</p>
                            <h3 className="text-4xl font-black text-slate-900 tracking-tight">{stat.value}</h3>
                        </div>
                    </div>
                ))}
            </div>

            <div className="bg-white p-10 rounded-[3rem] shadow-xl shadow-slate-200/40 border border-slate-50">
                <div className="flex items-center justify-between mb-12">
                    <div>
                        <h3 className="text-3xl font-black text-slate-900 tracking-tight">Revenue Trajectory</h3>
                        <p className="text-slate-400 font-bold text-xs uppercase tracking-widest mt-1">Real growth analysis for the last 6 months</p>
                    </div>
                    <div className="hidden md:flex gap-4">
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-primary shadow-[0_0_10px_rgba(79,70,229,0.4)]"></div>
                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Real Revenue</span>
                        </div>
                    </div>
                </div>
                <div className="h-[400px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={stats.monthlyData || []}>
                            <defs>
                                <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.15}/>
                                    <stop offset="95%" stopColor="#4F46E5" stopOpacity={0}/>
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="8 8" vertical={false} stroke="#f1f5f9" />
                            <XAxis 
                                dataKey="name" 
                                axisLine={false} 
                                tickLine={false} 
                                tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 900}} 
                                dy={15}
                            />
                            <YAxis 
                                axisLine={false} 
                                tickLine={false} 
                                tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 900}} 
                                tickFormatter={(value) => `₹${value}`} 
                                dx={-15}
                            />
                            <Tooltip 
                                cursor={{ stroke: '#4F46E5', strokeWidth: 2, strokeDasharray: '5 5' }}
                                contentStyle={{borderRadius: '1.5rem', border: 'none', boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.15)', padding: '1.5rem'}}
                                itemStyle={{fontWeight: 900, color: '#4F46E5', fontSize: '14px'}}
                                labelStyle={{fontWeight: 900, marginBottom: '0.5rem', color: '#1e293b', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.1em'}}
                                formatter={(value) => [`₹${value.toLocaleString()}`, 'Monthly Revenue']}
                            />
                            <Area 
                                type="monotone" 
                                dataKey="revenue" 
                                stroke="#4F46E5" 
                                strokeWidth={5} 
                                fillOpacity={1} 
                                fill="url(#colorRev)" 
                                dot={{r: 6, fill: '#4F46E5', strokeWidth: 3, stroke: '#fff'}} 
                                activeDot={{r: 10, strokeWidth: 0, fill: '#4F46E5'}} 
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-slate-900 p-10 rounded-[3rem] shadow-2xl text-white flex items-center justify-between relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-[100px] -mr-32 -mt-32"></div>
                    <div className="relative z-10">
                        <h4 className="text-[10px] font-black text-primary uppercase tracking-[0.3em] mb-3">Platform Status</h4>
                        <h3 className="text-3xl font-black mb-2 tracking-tight">Operational Excellence</h3>
                        <p className="text-slate-400 font-medium text-sm">All services are running smoothly across all regions.</p>
                    </div>
                    <div className="relative z-10 w-20 h-20 bg-emerald-500/10 rounded-full flex items-center justify-center border border-emerald-500/20 group-hover:scale-110 transition-transform duration-500">
                        <div className="w-4 h-4 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_20px_rgba(16,185,129,0.8)]"></div>
                    </div>
                </div>

                <div className="bg-white p-10 rounded-[3rem] shadow-xl shadow-slate-200/40 border border-slate-50 flex items-center justify-between group cursor-pointer hover:border-primary/30 transition-all">
                    <div>
                        <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-3">System Updates</h4>
                        <h3 className="text-2xl font-black text-slate-900 tracking-tight">MoM Growth Logic</h3>
                        <p className="text-slate-500 font-medium text-sm">Analytics now calculate real Month-over-Month growth.</p>
                    </div>
                    <div className="p-4 bg-slate-50 rounded-2xl group-hover:bg-primary group-hover:text-white transition-all">
                        <TrendingUp size={24} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
