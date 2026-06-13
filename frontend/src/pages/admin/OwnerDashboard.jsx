import { useState, useEffect } from 'react';
import { IndianRupee, Calendar, MapPin, Star } from 'lucide-react';
import api from '../../utils/api';

const OwnerDashboard = () => {
    const [stats, setStats] = useState(null);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const { data } = await api.get('/owner/stats');
                setStats(data);
            } catch (error) {
                console.error(error);
            }
        };
        fetchStats();
    }, []);

    if (!stats) return <div className="py-20 text-center text-slate-400 font-bold uppercase tracking-widest animate-pulse">Loading overview...</div>;

    const statCards = [
        { title: 'Total Earnings', value: `₹${(stats.totalRevenue || 0).toLocaleString()}`, icon: <IndianRupee size={24} className="text-emerald-600" />, bg: 'bg-emerald-50' },
        { title: 'Total Bookings', value: stats.totalBookings || 0, icon: <Calendar size={24} className="text-blue-600" />, bg: 'bg-blue-50' },
        { title: 'Total Turfs', value: stats.totalTurfs || 0, icon: <MapPin size={24} className="text-orange-600" />, bg: 'bg-orange-50' },
        { title: 'Avg Rating', value: (stats.avgRating || 0).toFixed(1), icon: <Star size={24} className="text-yellow-500" />, bg: 'bg-yellow-50' },
    ];

    return (
        <div className="py-8">
            <div className="mb-10">
                <h1 className="text-4xl font-black text-slate-900 tracking-tight">Owner Dashboard</h1>
                <p className="text-slate-500 font-medium">Manage your facilities and track your growth</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                {statCards.map((stat, i) => (
                    <div key={i} className="bg-white p-8 rounded-[2rem] shadow-xl shadow-slate-200/50 border border-slate-50 flex items-center gap-6 group hover:scale-[1.02] transition-all duration-300">
                        <div className={`p-5 rounded-2xl ${stat.bg} shadow-inner group-hover:scale-110 transition-transform`}>
                            {stat.icon}
                        </div>
                        <div>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{stat.title}</p>
                            <h3 className="text-3xl font-black text-slate-900 tracking-tight">{stat.value}</h3>
                        </div>
                    </div>
                ))}
            </div>

            <div className="bg-slate-900 p-10 rounded-[3rem] text-white relative overflow-hidden shadow-2xl">
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-[100px] -mr-32 -mt-32"></div>
                <div className="relative z-10">
                    <h2 className="text-3xl font-black mb-4">Welcome back, Partner!</h2>
                    <p className="text-slate-400 max-w-xl text-lg font-medium leading-relaxed">
                        Your turfs are performing great this month. Check your incoming bookings and keep your slots updated for maximum revenue!
                    </p>
                </div>
            </div>
        </div>
    );
};

export default OwnerDashboard;
