import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';
import api from '../../utils/api';
import Button from '../../components/ui/Button';
import toast from 'react-hot-toast';
import PaymentModal from '../../components/ui/PaymentModal';
import { Download, CreditCard, Clock, MapPin, CheckCircle } from 'lucide-react';

const Profile = () => {
    const { userInfo } = useSelector(state => state.auth);
    const [bookings, setBookings] = useState([]);
    const [showPaymentModal, setShowPaymentModal] = useState(false);
    const [selectedBooking, setSelectedBooking] = useState(null);

    if (!userInfo) return <Navigate to="/login" replace />;

    const fetchMyBookings = async () => {
        try {
            const { data } = await api.get('/bookings/mybookings');
            setBookings(data);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        fetchMyBookings();
    }, []);

    const handlePayClick = (booking) => {
        setSelectedBooking(booking);
        setShowPaymentModal(true);
    };

    const onPaymentSuccess = async (paymentData) => {
        setShowPaymentModal(false);
        const loadingToast = toast.loading('Processing payment...');

        try {
            await api.put(`/bookings/${selectedBooking._id}/status`, { 
                status: 'confirmed',
                isPaid: true,
                paymentId: paymentData.razorpay_payment_id
            });
            
            toast.dismiss(loadingToast);
            toast.success('Payment successful! Booking is now confirmed.');
            fetchMyBookings();
        } catch (error) {
            toast.dismiss(loadingToast);
            toast.error('Payment update failed.');
        }
    };

    const downloadReceipt = (booking) => {
        const receiptWindow = window.open('', '_blank');
        const content = `
            <html>
                <head>
                    <title>Booking Receipt - ${booking._id}</title>
                    <style>
                        body { font-family: sans-serif; padding: 40px; color: #333; }
                        .receipt-card { max-width: 600px; margin: 0 auto; border: 2px solid #eee; padding: 30px; border-radius: 20px; }
                        .header { border-bottom: 2px solid #f0f0f0; padding-bottom: 20px; margin-bottom: 20px; text-align: center; }
                        .row { display: flex; justify-content: space-between; margin-bottom: 15px; }
                        .label { color: #888; font-weight: bold; }
                        .value { font-weight: bold; }
                        .total { font-size: 24px; color: #4F46E5; margin-top: 20px; border-top: 2px solid #f0f0f0; pt: 20px; }
                        .stamp { color: #059669; border: 3px solid #059669; padding: 10px 20px; border-radius: 10px; display: inline-block; transform: rotate(-5deg); margin-top: 20px; font-weight: bold; }
                    </style>
                </head>
                <body>
                    <div class="receipt-card">
                        <div class="header">
                            <h1>TURFBOOKING</h1>
                            <p>Official Payment Receipt</p>
                        </div>
                        <div class="row"><span class="label">Booking ID:</span> <span class="value">${booking._id}</span></div>
                        <div class="row"><span class="label">Customer:</span> <span class="value">${userInfo.name}</span></div>
                        <div class="row"><span class="label">Turf:</span> <span class="value">${booking.turf?.name}</span></div>
                        <div class="row"><span class="label">Date:</span> <span class="value">${new Date(booking.date).toLocaleDateString()}</span></div>
                        <div class="row"><span class="label">Slot:</span> <span class="value">${booking.slot.startTime} - ${booking.slot.endTime}</span></div>
                        <div class="total row"><span>Total Amount Paid:</span> <span>₹${booking.totalPrice}</span></div>
                        <div style="text-align: center;"><div class="stamp">PAID & CONFIRMED</div></div>
                        <p style="text-align: center; margin-top: 40px; color: #999; font-size: 12px;">This is a computer generated receipt and does not require a physical signature.</p>
                    </div>
                    <script>window.print();</script>
                </body>
            </html>
        `;
        receiptWindow.document.write(content);
        receiptWindow.document.close();
    };

    return (
        <div className="max-w-5xl mx-auto py-12 px-4">
            <div className="flex flex-col md:flex-row gap-8 mb-12">
                <div className="flex-1 bg-white p-8 rounded-[2rem] shadow-xl shadow-slate-200/50 border border-slate-100 flex items-center gap-8">
                    <div className="w-24 h-24 bg-primary/10 rounded-3xl flex items-center justify-center text-primary text-4xl font-black shadow-inner">
                        {userInfo.name.charAt(0)}
                    </div>
                    <div>
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1">Authenticated Member</span>
                        <h2 className="text-4xl font-black text-slate-900 tracking-tight">{userInfo.name}</h2>
                        <p className="text-slate-500 font-medium">{userInfo.email}</p>
                    </div>
                </div>
            </div>

            <div className="flex items-center justify-between mb-8">
                <h2 className="text-3xl font-black text-slate-900 tracking-tight">Booking History</h2>
                <div className="bg-slate-100 px-4 py-2 rounded-2xl text-xs font-bold text-slate-500 uppercase tracking-wider">
                    {bookings.length} Total Bookings
                </div>
            </div>

            <div className="grid gap-6">
                {bookings.map(booking => (
                    <div key={booking._id} className="bg-white p-8 rounded-[2rem] shadow-lg shadow-slate-100 border border-slate-100 flex flex-col md:flex-row justify-between md:items-center gap-6 group hover:border-primary/20 transition-all duration-300">
                        <div className="flex gap-6 items-center">
                            <div className="hidden sm:flex w-16 h-16 bg-slate-50 rounded-2xl items-center justify-center text-slate-400">
                                <MapPin size={24} />
                            </div>
                            <div>
                                <h3 className="text-2xl font-black text-slate-800 mb-2 group-hover:text-primary transition">{booking.turf?.name}</h3>
                                <div className="flex flex-wrap gap-4 text-sm font-bold text-slate-500">
                                    <span className="flex items-center gap-1.5"><Clock size={16} /> {new Date(booking.date).toLocaleDateString()}</span>
                                    <span className="flex items-center gap-1.5 text-primary bg-primary/5 px-2 py-1 rounded-lg">{booking.slot.startTime} - {booking.slot.endTime}</span>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col items-end gap-3">
                            <div className="flex flex-col items-end">
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Amount Paid</span>
                                <p className="text-3xl font-black text-slate-900 tracking-tight">₹{booking.totalPrice}</p>
                            </div>
                            
                            <div className="flex gap-2">
                                <span className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest ${
                                    booking.status === 'confirmed' || booking.status === 'completed' ? 'bg-green-100 text-green-700' : 
                                    booking.status === 'approved' ? 'bg-blue-100 text-blue-700' :
                                    booking.status === 'cancelled' ? 'bg-red-100 text-red-700' : 
                                    'bg-yellow-100 text-yellow-700 shadow-lg shadow-yellow-100/50'
                                }`}>
                                    {booking.status === 'pending' ? 'Waiting for Approval' : booking.status}
                                </span>

                                {booking.status === 'approved' && (
                                    <Button 
                                        className="rounded-xl px-4 py-2 text-[10px] flex items-center gap-2"
                                        onClick={() => handlePayClick(booking)}
                                    >
                                        <CreditCard size={14} /> Pay Now
                                    </Button>
                                )}

                                {(booking.status === 'confirmed' || booking.status === 'completed') && (
                                    <button 
                                        onClick={() => downloadReceipt(booking)}
                                        className="bg-slate-900 text-white px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 hover:bg-black transition shadow-lg shadow-slate-200"
                                    >
                                        <Download size={14} /> Receipt
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                ))}

                {bookings.length === 0 && (
                    <div className="text-center py-24 bg-slate-50 rounded-[2.5rem] border-2 border-dashed border-slate-200">
                        <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm text-slate-300">
                            <Clock size={32} />
                        </div>
                        <h3 className="text-xl font-bold text-slate-800 mb-2">No Bookings Yet</h3>
                        <p className="text-slate-500">Your sport adventures will appear here!</p>
                    </div>
                )}
            </div>

            {selectedBooking && (
                <PaymentModal 
                    isOpen={showPaymentModal}
                    onClose={() => setShowPaymentModal(false)}
                    onSuccess={onPaymentSuccess}
                    amount={selectedBooking.totalPrice}
                    turfName={selectedBooking.turf?.name}
                />
            )}
        </div>
    );
};

export default Profile;
