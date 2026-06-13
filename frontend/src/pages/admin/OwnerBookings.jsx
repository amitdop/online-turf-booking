import { useState, useEffect } from 'react';
import api from '../../utils/api';
import toast from 'react-hot-toast';
import { Check, X, Clock, User, Calendar, CreditCard } from 'lucide-react';

const OwnerBookings = () => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchBookings = async () => {
        setLoading(true);
        try {
            const { data } = await api.get('/bookings/owner');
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
            toast.success(`Booking ${status === 'approved' ? 'Approved' : 'Rejected'}`);
            fetchBookings();
        } catch (error) {
            toast.dismiss(loadingToast);
            toast.error('Failed to update status');
        }
    };

    if (loading) return <div className="py-20 text-center text-slate-400">Loading bookings...</div>;

    return (
        <div className="py-8">
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-4xl font-black text-slate-900 tracking-tight">Booking Requests</h1>
                <div className="flex gap-2">
                    <span className="bg-yellow-100 text-yellow-700 px-4 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest">
                        {bookings.filter(b => b.status === 'pending').length} Pending
                    </span>
                    <span className="bg-green-100 text-green-700 px-4 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest">
                        {bookings.filter(b => b.isPaid).length} Paid
                    </span>
                </div>
            </div>

            <div className="grid gap-6">
                {bookings.map(booking => (
                    <div key={booking._id} className="bg-white p-8 rounded-[2rem] shadow-xl shadow-slate-200/50 border border-slate-100 flex flex-col lg:flex-row justify-between lg:items-center gap-8 transition-all hover:border-primary/20">
                        <div className="flex flex-col sm:flex-row gap-8">
                            <div className="flex flex-col">
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">User Details</span>
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-500 font-bold uppercase">
                                        {booking.user?.name.charAt(0)}
                                    </div>
                                    <div>
                                        <p className="font-black text-slate-900 leading-none mb-1">{booking.user?.name}</p>
                                        <p className="text-xs text-slate-500 font-medium">{booking.user?.email}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-col">
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Turf & Schedule</span>
                                <p className="font-black text-slate-900 leading-none mb-1">{booking.turf?.name}</p>
                                <div className="flex items-center gap-3 text-xs font-bold text-primary">
                                    <span className="flex items-center gap-1"><Calendar size={14} /> {new Date(booking.date).toLocaleDateString()}</span>
                                    <span className="flex items-center gap-1"><Clock size={14} /> {booking.slot.startTime} - {booking.slot.endTime}</span>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center justify-between lg:justify-end gap-12">
                            <div className="flex flex-col items-end">
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Expected Revenue</span>
                                <p className="text-3xl font-black text-slate-900">₹{booking.totalPrice}</p>
                                {booking.isPaid ? (
                                    <span className="text-[10px] font-bold text-green-600 flex items-center gap-1 mt-1"><CreditCard size={12} /> Paid & Confirmed</span>
                                ) : (
                                    <span className="text-[10px] font-bold text-slate-400 flex items-center gap-1 mt-1">Payment Pending</span>
                                )}
                            </div>

                            <div className="flex flex-col items-end gap-3">
                                <span className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest ${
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
                                            className="bg-primary text-white p-2.5 rounded-xl hover:bg-primary-hover transition shadow-lg shadow-primary/20"
                                            title="Approve"
                                        >
                                            <Check size={20} />
                                        </button>
                                        <button 
                                            onClick={() => updateStatus(booking._id, 'cancelled')}
                                            className="bg-slate-100 text-slate-600 p-2.5 rounded-xl hover:bg-red-50 hover:text-red-600 transition"
                                            title="Reject"
                                        >
                                            <X size={20} />
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                ))}

                {bookings.length === 0 && (
                    <div className="text-center py-24 bg-slate-50 rounded-[2.5rem] border-2 border-dashed border-slate-200">
                        <p className="text-slate-500 font-bold uppercase tracking-widest">No booking requests found.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default OwnerBookings;
