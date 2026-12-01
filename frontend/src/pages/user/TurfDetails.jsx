import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MapPin, CheckCircle, Clock, Star, AlertCircle } from 'lucide-react';
import Button from '../../components/ui/Button';
import toast from 'react-hot-toast';
import api, { getAssetUrl } from '../../utils/api';
import { useSelector } from 'react-redux';
import { motion } from 'framer-motion';

const TurfDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { userInfo } = useSelector(state => state.auth);
    const [turf, setTurf] = useState(null);
    const [loading, setLoading] = useState(true);
    
    // Booking Form State
    const [selectedDate, setSelectedDate] = useState('');
    const [duration, setDuration] = useState(1);
    const [startTime, setStartTime] = useState('');

    // Review Form State
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState('');

    useEffect(() => {
        const fetchTurf = async () => {
            try {
                const { data } = await api.get(`/turfs/${id}`);
                setTurf(data);
            } catch (error) {
                toast.error('Failed to load turf');
            } finally {
                setLoading(false);
            }
        };
        fetchTurf();
    }, [id]);

    const getEndTime = (start, dur) => {
        if (!start) return '';
        const [hours, mins] = start.split(':').map(Number);
        const endHours = (hours + dur) % 24;
        return `${endHours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}`;
    };

    const calculatePrice = () => {
        if (!turf || !turf.pricing) return 0;
        if (duration === 1) return turf.pricing.perHour;
        if (duration === 2) return turf.pricing.twoHours || (turf.pricing.perHour * 2);
        if (duration === 3) return turf.pricing.threeHours || (turf.pricing.perHour * 3);
        return turf.pricing.perHour * duration;
    };

    const generateStartTimes = () => {
        if (!turf) return [];
        
        // Fallback for missing operating hours
        const openTime = turf.operatingHours?.start || '06:00';
        const closeTime = turf.operatingHours?.end || '23:00';

        const times = [];
        const start = parseInt(openTime.split(':')[0]);
        const end = parseInt(closeTime.split(':')[0]);
        
        // Safety check
        if (isNaN(start) || isNaN(end)) return [];

        for (let i = start; i <= end - duration; i++) {
            times.push(`${i.toString().padStart(2, '0')}:00`);
            times.push(`${i.toString().padStart(2, '0')}:30`);
        }
        return times;
    };

    const handleBookingClick = async (e) => {
        e.preventDefault();
        if (!userInfo) {
            toast.error('Please login to book a slot');
            return navigate('/login');
        }
        if (!selectedDate || !startTime) {
            return toast.error('Please select date and time');
        }

        const totalPrice = calculatePrice();
        const loadingToast = toast.loading('Sending booking request...');

        try {
            const endTime = getEndTime(startTime, duration);
            await api.post('/bookings', {
                turf: id,
                date: selectedDate,
                slot: { startTime, endTime },
                totalPrice
            });
            
            toast.dismiss(loadingToast);
            toast.success('Booking request sent! Wait for admin confirmation.');
            navigate('/profile');
        } catch (error) {
            toast.dismiss(loadingToast);
            toast.error(error.response?.data?.message || 'Failed to send request');
        }
    };

    const handleReviewSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post(`/turfs/${id}/reviews`, { rating, comment });
            toast.success('Review submitted successfully');
            setRating(0);
            setComment('');
            const { data } = await api.get(`/turfs/${id}`);
            setTurf(data);
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to submit review');
        }
    };

    if (loading) return <div className="py-20 text-center text-slate-500">Loading turf details...</div>;
    if (!turf) return <div className="py-20 text-center text-slate-500">Turf not found</div>;

    const totalPrice = calculatePrice();
    const availableStartTimes = generateStartTimes();

    return (
        <div className="py-8">
            <div className="rounded-3xl overflow-hidden h-[450px] mb-8 relative border border-slate-100 shadow-xl group">
                <img 
                    src={getAssetUrl(
                        turf.images?.[0] ||
                        'https://images.unsplash.com/photo-1459865264687-595d652de67e?auto=format&fit=crop&q=80'
                    )}
                    alt={turf.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-700" 
                    onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1459865264687-595d652de67e?auto=format&fit=crop&q=80' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                    <div>
                        <h1 className="text-4xl font-black text-white mb-2">{turf.name}</h1>
                        <div className="flex items-center gap-4 text-white/90">
                            <span className="flex items-center gap-1 font-medium"><MapPin size={18} className="text-primary" /> {turf.city || turf.location?.city}</span>
                            <span className="flex items-center gap-1 font-bold text-yellow-400"><Star size={18} className="fill-yellow-400" /> {turf.rating?.toFixed(1) || '0.0'}</span>
                        </div>
                    </div>
                </div>
            </div>
            
            <div className="grid md:grid-cols-3 gap-12">
                <div className="md:col-span-2">
                    <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm mb-8">
                        <h2 className="text-2xl font-bold mb-4 text-slate-900">About this Turf</h2>
                        <p className="text-slate-600 leading-relaxed text-lg">{turf.description}</p>
                    </div>

                    <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm mb-8">
                        <h2 className="text-2xl font-bold mb-6 text-slate-900">Facilities</h2>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
                            {turf.facilities.map((fac, i) => (
                                <div key={i} className="flex items-center gap-3 p-4 rounded-2xl bg-slate-50 text-slate-700 font-semibold border border-slate-100 transition hover:border-primary/30">
                                    <CheckCircle size={20} className="text-primary" /> {fac}
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="mt-12">
                        <div className="flex items-center justify-between mb-8">
                            <h2 className="text-3xl font-bold text-slate-900">Guest Reviews</h2>
                            <span className="bg-slate-100 px-4 py-2 rounded-full text-sm font-bold text-slate-600">{turf.numReviews} Total</span>
                        </div>
                        
                        <div className="space-y-6 mb-12">
                            {turf.reviews && turf.reviews.map(review => (
                                <div key={review._id} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold uppercase">{review.name.charAt(0)}</div>
                                            <span className="font-bold text-slate-800 text-lg">{review.name}</span>
                                        </div>
                                        <div className="flex items-center gap-1 bg-yellow-50 px-3 py-1.5 rounded-xl border border-yellow-100">
                                            <Star size={16} className="fill-yellow-400 text-yellow-400" />
                                            <span className="text-yellow-700 font-bold">{review.rating}</span>
                                        </div>
                                    </div>
                                    <p className="text-slate-600 text-lg italic">"{review.comment}"</p>
                                    <p className="text-xs text-slate-400 mt-4 font-bold uppercase tracking-wider">{new Date(review.createdAt).toLocaleDateString()}</p>
                                </div>
                            ))}
                        </div>

                        {userInfo ? (
                            <div className="bg-white border-2 border-slate-100 p-8 rounded-3xl">
                                <h3 className="text-2xl font-bold mb-6 text-slate-900">Leave a Review</h3>
                                <form onSubmit={handleReviewSubmit} className="space-y-6">
                                    <div>
                                        <label className="block text-sm font-bold text-slate-500 uppercase tracking-wider mb-2">Rating</label>
                                        <select 
                                            value={rating} 
                                            onChange={(e) => setRating(Number(e.target.value))}
                                            className="w-full px-5 py-4 border-none bg-slate-50 rounded-2xl outline-none font-bold"
                                            required
                                        >
                                            <option value="">Choose stars...</option>
                                            {[5, 4, 3, 2, 1].map(n => <option key={n} value={n}>{n} Stars</option>)}
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-slate-500 uppercase tracking-wider mb-2">Comment</label>
                                        <textarea
                                            value={comment}
                                            onChange={(e) => setComment(e.target.value)}
                                            rows="4"
                                            className="w-full px-5 py-4 border-none bg-slate-50 rounded-2xl outline-none transition text-lg"
                                            required
                                        ></textarea>
                                    </div>
                                    <Button type="submit" className="px-10 py-4 text-lg">Post Review</Button>
                                </form>
                            </div>
                        ) : null}
                    </div>
                </div>

                <motion.aside
                    className="md:sticky md:top-24 md:self-start"
                    initial={{ opacity: 0, x: 18, rotateY: -8 }}
                    animate={{ opacity: 1, x: 0, rotateY: 0 }}
                    transition={{ duration: 0.7, ease: 'easeOut' }}
                    style={{ transformPerspective: 1200, transformOrigin: 'left center' }}
                >
                    <div className="book-panel rounded-[2rem] border-y border-r border-emerald-100 bg-white p-6 shadow-2xl shadow-primary/10 sm:p-8">
                        <div className="mb-7 border-b border-emerald-100 pb-5">
                            <p className="mb-2 text-[10px] font-black uppercase tracking-[0.2em] text-primary">Your game plan</p>
                            <h3 className="text-3xl font-black tracking-tight text-slate-900">Reserve a spot</h3>
                        </div>
                        <div className="mb-6 grid grid-cols-3 gap-2" aria-label="Booking steps">
                            {['Choose a day', 'Pick a slot', 'Play'].map((step, index) => (
                                <div key={step} className="rounded-xl bg-accent px-2 py-2 text-center">
                                    <span className="mb-1 block text-[10px] font-black text-primary">0{index + 1}</span>
                                    <span className="text-[10px] font-bold text-slate-600">{step}</span>
                                </div>
                            ))}
                        </div>
                        <div className="space-y-6">
                            <div>
                                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2">Select Date</label>
                                <input 
                                    type="date" 
                                    className="w-full px-5 py-4 bg-slate-50 border-none rounded-2xl outline-none font-bold text-slate-700"
                                    value={selectedDate}
                                    onChange={(e) => setSelectedDate(e.target.value)}
                                    min={new Date().toISOString().split('T')[0]}
                                />
                            </div>
                            <div>
                                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2">Duration</label>
                                <div className="grid grid-cols-3 gap-3">
                                    {[1, 2, 3].map(d => (
                                        <button 
                                            key={d}
                                            onClick={() => { setDuration(d); setStartTime(''); }}
                                            className={`py-3 text-sm font-black rounded-2xl border-2 transition-all ${duration === d ? 'bg-primary border-primary text-white' : 'bg-white border-slate-100 text-slate-400'}`}
                                        >
                                            {d} HR
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div>
                                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2">Start Time</label>
                                {availableStartTimes.length > 0 ? (
                                    <select 
                                        className="w-full px-5 py-4 bg-slate-50 border-none rounded-2xl outline-none font-bold text-slate-700"
                                        value={startTime}
                                        onChange={(e) => setStartTime(e.target.value)}
                                    >
                                        <option value="">Pick time...</option>
                                        {availableStartTimes.map(time => (
                                            <option key={time} value={time}>{time}</option>
                                        ))}
                                    </select>
                                ) : (
                                    <div className="flex items-center gap-2 p-4 bg-rose-50 text-rose-600 rounded-2xl border border-rose-100 text-xs font-bold">
                                        <AlertCircle size={16} /> No slots available for this duration.
                                    </div>
                                )}
                            </div>
                            <div className="pt-6 border-t">
                                <div className="flex justify-between items-end mb-8">
                                    <div>
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Pricing</p>
                                        <p className="text-3xl font-black text-slate-900 tracking-tight">₹{totalPrice}</p>
                                    </div>
                                </div>
                                <Button 
                                    className="w-full py-5 text-xl font-black rounded-[1.5rem]" 
                                    onClick={handleBookingClick}
                                    disabled={availableStartTimes.length === 0}
                                >
                                    Book Now
                                </Button>
                            </div>
                        </div>
                    </div>
                </motion.aside>
                </div>
            </div>
    );
};

export default TurfDetails;
