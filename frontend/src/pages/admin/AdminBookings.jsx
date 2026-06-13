import { useState, useEffect } from 'react';
import api from '../../utils/api';
import toast from 'react-hot-toast';
import { Check, X, Clock, User, Calendar, CreditCard, Search, Trash2, ShieldCheck } from 'lucide-react';
import Button from '../../components/ui/Button';

const AdminBookings = () => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [isCleaning, setIsCleaning] = useState(false);

    const fetchBookings = async () => {
        setLoading(true);
        try {
            const { data } = await api.get('/bookings');
            setBookings(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBookings();
    }, []);

    const updateStatus = async (id, status) => {
        const loadingToast = toast.loading('Updating status...');
        try {
            await api.put(`/bookings/${id}/status`, { status });
            toast.dismiss(loadingToast);
            toast.success(`Booking ${status === 'approved' ? 'Approved' : 'Cancelled'}`);
            fetchBookings();
        } catch (error) {
            toast.dismiss(loadingToast);
            toast.error('Failed to update status');
        }
    };

    const handleCleanup = async () => {
        if (!window.confirm('This will permanently delete all bookings associated with deleted turfs. Continue?')) return;
        
        setIsCleaning(true);
        try {
            const { data } = await api.delete('/admin/cleanup-bookings');
            toast.success(data.message);
            fetchBookings();
        } catch (error) {
            toast.error('Cleanup failed');
        } finally {
            setIsCleaning(false);
        }
    };

    // Filter out bookings where the turf has been deleted
    const validBookings = bookings.filter(b => b.turf !== null);

    const filteredBookings = validBookings.filter(b => 
        b.user?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        b.turf?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        b._id.includes(searchTerm)
    );

    if (loading) return <div className="py-20 text-center text-slate-400 font-black uppercase tracking-[0.2em] animate-pulse">Retrieving Global Bookings...</div>;

    return (
        <div className="py-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-6">
                <div>
                    <h1 className="text-4xl font-black text-slate-900 tracking-tight">Global Management</h1>
                    <p className="text-slate-500 font-medium">Monitoring all system-wide booking activities</p>
                </div>
                
                <div className="flex flex-col sm:flex-row items-center gap-4">
                    <button 
                        onClick={handleCleanup}
                        disabled={isCleaning}
                        className="flex items-center gap-2 px-6 py-4 bg-rose-50 text-rose-600 rounded-2xl font-black text-[10px] uppercase tracking-widest border border-rose-100 hover:bg-rose-600 hover:text-white transition-all disabled:opacity-50 shadow-sm"
                    >
                        <Trash2 size={16} /> {isCleaning ? 'Cleaning...' : 'Cleanup Legacy Data'}
                    </button>

                    <div className="relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input 
                            type="text" 
                            placeholder="Search users, turfs, or IDs..." 
                            className="pl-12 pr-6 py-4 bg-white border border-slate-100 rounded-2xl shadow-sm focus:ring-2 focus:ring-primary/20 outline-none w-full md:w-80 font-medium transition-all"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            <div className="grid gap-6">
                {filteredBookings.map(booking => (
                    <div key={booking._id} className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-50 flex flex-col lg:flex-row justify-between lg:items-center gap-8 transition-all hover:border-primary/20 group">
                        <div className="flex flex-col sm:flex-row gap-10">
                            <div className="flex flex-col min-w-[150px]">
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Customer</span>
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary font-black uppercase">
                                        {booking.user?.name.charAt(0)}
                                    </div>
                                    <div>
                                        <p className="font-black text-slate-900 leading-none mb-1">{booking.user?.name}</p>
                                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-tighter">{booking.user?.email}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-col">
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Facility & Schedule</span>
                                <div className="flex items-center gap-2 mb-1">
                                    <p className="font-black text-slate-900 tracking-tight">{booking.turf?.name}</p>
                                    <span className="text-[10px] text-slate-300 font-bold">#...{booking._id.substring(booking._id.length - 6)}</span>
                                </div>
                                <div className="flex items-center gap-4 text-xs font-black text-slate-400">
                                    <span className="flex items-center gap-1.5"><Calendar size={14} className="text-primary" /> {new Date(booking.date).toLocaleDateString()}</span>
                                    <span className="flex items-center gap-1.5"><Clock size={14} className="text-primary" /> {booking.slot.startTime} - {booking.slot.endTime}</span>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center justify-between lg:justify-end gap-16 border-t lg:border-t-0 pt-6 lg:pt-0 border-slate-50">
                            <div className="flex flex-col items-end">
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Financials</span>
                                <p className="text-3xl font-black text-slate-900">₹{booking.totalPrice}</p>
                                <span className={`text-[10px] font-black flex items-center gap-1 mt-1 uppercase tracking-widest ${booking.isPaid ? 'text-green-600' : 'text-slate-400'}`}>
                                    {booking.isPaid ? <><ShieldCheck size={12} /> Transaction Verified</> : 'Pending Payment'}
                                </span>
                            </div>

                            <div className="flex flex-col items-end gap-3 min-w-[140px]">
                                <span className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-sm ${
                                    booking.status === 'confirmed' || booking.status === 'completed' ? 'bg-green-100 text-green-700' : 
                                    booking.status === 'approved' ? 'bg-blue-100 text-blue-700' :
                                    booking.status === 'cancelled' ? 'bg-red-100 text-red-700' : 
                                    'bg-yellow-100 text-yellow-700'
                                }`}>
                                    {booking.status}
                                </span>

                                {booking.status === 'pending' && (
                                    <div className="flex gap-2">
                                        <button 
                                            onClick={() => updateStatus(booking._id, 'approved')}
                                            className="bg-primary text-white p-3 rounded-2xl hover:bg-primary-hover transition-all shadow-lg shadow-primary/20 active:scale-95"
                                            title="Approve Booking"
                                        >
                                            <Check size={20} />
                                        </button>
                                        <button 
                                            onClick={() => updateStatus(booking._id, 'cancelled')}
                                            className="bg-slate-900 text-white p-3 rounded-2xl hover:bg-red-600 transition-all shadow-lg shadow-slate-200 active:scale-95"
                                            title="Reject Booking"
                                        >
                                            <X size={20} />
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                ))}

                {filteredBookings.length === 0 && (
                    <div className="text-center py-32 bg-slate-50 rounded-[3rem] border-2 border-dashed border-slate-200">
                        <p className="text-slate-400 font-black uppercase tracking-[0.2em]">No matching active records found.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminBookings;
