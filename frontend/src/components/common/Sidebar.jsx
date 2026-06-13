import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, Calendar, MapPin, X, Menu, Bell } from 'lucide-react';
import { useState, useEffect } from 'react';
import api from '../../utils/api';

const Sidebar = ({ role }) => {
    const location = useLocation();
    const [isOpen, setIsOpen] = useState(false);
    const [pendingCount, setPendingCount] = useState(0);

    const fetchPendingCount = async () => {
        try {
            const endpoint = role === 'admin' ? '/bookings' : '/bookings/owner';
            const { data } = await api.get(endpoint);
            const count = data.filter(b => b.status === 'pending').length;
            setPendingCount(count);
        } catch (error) {
            console.error('Failed to fetch pending count', error);
        }
    };

    useEffect(() => {
        fetchPendingCount();
        const interval = setInterval(fetchPendingCount, 30000); // Poll every 30s
        return () => clearInterval(interval);
    }, [role]);

    const adminLinks = [
        { name: 'Dashboard', path: '/admin/dashboard', icon: <LayoutDashboard size={20} /> },
        { name: 'Users', path: '/admin/users', icon: <Users size={20} /> },
        { name: 'Turfs', path: '/admin/turfs', icon: <MapPin size={20} /> },
        { name: 'Bookings', path: '/admin/bookings', icon: <Calendar size={20} />, badge: true },
    ];

    const ownerLinks = [
        { name: 'Dashboard', path: '/owner/dashboard', icon: <LayoutDashboard size={20} /> },
        { name: 'My Turfs', path: '/owner/turfs', icon: <MapPin size={20} /> },
        { name: 'Bookings', path: '/owner/bookings', icon: <Calendar size={20} />, badge: true },
    ];

    const links = role === 'admin' ? adminLinks : ownerLinks;

    return (
        <>
            {/* Mobile Toggle */}
            <button 
                onClick={() => setIsOpen(!isOpen)}
                className="md:hidden fixed bottom-6 right-6 z-50 bg-primary text-white p-4 rounded-full shadow-2xl hover:scale-110 transition active:scale-95"
            >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {/* Sidebar */}
            <div className={`
                fixed inset-y-0 left-0 z-40 w-72 bg-slate-900 text-white p-6 flex flex-col transform transition-transform duration-300 ease-in-out shadow-2xl
                md:relative md:translate-x-0
                ${isOpen ? 'translate-x-0' : '-translate-x-full'}
            `}>
                <div className="mb-12 mt-4 flex items-center justify-between">
                    <Link to="/" className="group">
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-1 block">Platform</span>
                        <h2 className="text-2xl font-black text-white group-hover:text-primary transition">
                            {role === 'admin' ? 'ADMIN' : 'OWNER'} <span className="text-primary font-light">PANEL</span>
                        </h2>
                    </Link>
                    {pendingCount > 0 && (
                        <div className="relative group cursor-help" title={`${pendingCount} Pending Requests`}>
                            <Bell className="text-yellow-400 animate-bounce" size={20} />
                            <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[8px] font-black w-4 h-4 rounded-full flex items-center justify-center border-2 border-slate-900">
                                {pendingCount}
                            </span>
                        </div>
                    )}
                </div>

                <nav className="space-y-3 flex-grow">
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4 ml-4">Main Menu</p>
                    {links.map((link) => {
                        const isActive = location.pathname.startsWith(link.path);
                        return (
                            <Link
                                key={link.name}
                                to={link.path}
                                onClick={() => setIsOpen(false)}
                                className={`flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-300 group relative ${
                                    isActive 
                                        ? 'bg-primary text-white shadow-lg shadow-primary/20 scale-[1.02]' 
                                        : 'hover:bg-slate-800/50 text-slate-400 hover:text-white'
                                }`}
                            >
                                <span className={`transition-transform duration-300 ${isActive ? 'scale-110' : 'group-hover:scale-110'}`}>
                                    {link.icon}
                                </span>
                                <span className="font-bold tracking-wide">{link.name}</span>
                                
                                {link.badge && pendingCount > 0 && !isActive && (
                                    <span className="ml-auto bg-yellow-500 text-black text-[10px] font-black px-2 py-0.5 rounded-lg animate-pulse">
                                        {pendingCount}
                                    </span>
                                )}

                                {isActive && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-white animate-pulse"></div>}
                            </Link>
                        );
                    })}
                </nav>

                <div className="mt-auto pt-8 border-t border-slate-800/50">
                    <div className="bg-slate-800/30 p-4 rounded-2xl border border-slate-700/30">
                        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">System Status</p>
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                            <span className="text-xs font-bold text-slate-300">Server Online</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Backdrop for mobile */}
            {isOpen && (
                <div 
                    className="fixed inset-0 bg-black/60 backdrop-blur-sm z-30 md:hidden animate-in fade-in duration-300"
                    onClick={() => setIsOpen(false)}
                ></div>
            )}
        </>
    );
};

export default Sidebar;
