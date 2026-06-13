import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, MapPin, Filter, Star } from 'lucide-react';
import api from '../../utils/api';
import Button from '../../components/ui/Button';

const Turfs = () => {
    const [turfs, setTurfs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [city, setCity] = useState('');
    const [sport, setSport] = useState('');

    const cities = ['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Pune', 'Chennai', 'Kolkata'];
    const sports = ['Football', 'Cricket', 'Badminton', 'Tennis', 'Basketball'];

    useEffect(() => {
        const fetchTurfs = async () => {
            setLoading(true);
            try {
                const { data } = await api.get(`/turfs`, {
                    params: {
                        keyword: search,
                        location: city,
                        sport: sport
                    }
                });
                setTurfs(data.turfs);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchTurfs();
    }, [search, city, sport]);

    return (
        <div className="py-8">
            <div className="mb-10">
                <h1 className="text-4xl font-bold text-slate-900 mb-2">Find Your Perfect Turf</h1>
                <p className="text-slate-500">Discover and book premium sports facilities in your city.</p>
            </div>

            {/* Filters Bar */}
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 mb-8 grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Search</label>
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input 
                            type="text" 
                            placeholder="Turf name..." 
                            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-primary/20 outline-none transition"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                </div>

                <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">City</label>
                    <select 
                        className="w-full px-4 py-2.5 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-primary/20 outline-none transition appearance-none cursor-pointer"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                    >
                        <option value="">All Cities</option>
                        {cities.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                </div>

                <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Sport</label>
                    <select 
                        className="w-full px-4 py-2.5 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-primary/20 outline-none transition appearance-none cursor-pointer"
                        value={sport}
                        onChange={(e) => setSport(e.target.value)}
                    >
                        <option value="">All Sports</option>
                        {sports.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                </div>

                <div className="flex items-center gap-2">
                    {(search || city || sport) && (
                        <button 
                            onClick={() => { setSearch(''); setCity(''); setSport(''); }}
                            className="text-sm font-semibold text-primary hover:text-primary-hover underline underline-offset-4 px-2 py-2"
                        >
                            Reset Filters
                        </button>
                    )}
                </div>
            </div>

            {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {[1, 2, 3, 4, 5, 6].map(n => (
                        <div key={n} className="h-[400px] bg-slate-100 animate-pulse rounded-3xl"></div>
                    ))}
                </div>
            ) : (
                <>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {turfs.map(turf => (
                            <Link to={`/turfs/${turf._id}`} key={turf._id} className="group bg-white rounded-3xl overflow-hidden border border-slate-100 hover:shadow-2xl hover:shadow-primary/5 transition duration-500 flex flex-col">
                                <div className="h-56 overflow-hidden relative">
                                    <img 
                                        src={turf.images && turf.images[0] 
                                            ? (turf.images[0].startsWith('http') ? turf.images[0] : `http://localhost:5000${turf.images[0]}`)
                                            : 'https://images.unsplash.com/photo-1459865264687-595d652de67e?auto=format&fit=crop&q=80'} 
                                        alt={turf.name} 
                                        className="w-full h-full object-cover group-hover:scale-110 transition duration-700" 
                                        onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1459865264687-595d652de67e?auto=format&fit=crop&q=80' }}
                                    />
                                    <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-2xl text-sm font-bold text-slate-800 flex items-center gap-1 shadow-sm">
                                        <Star size={16} className="fill-yellow-400 text-yellow-400" />
                                        {turf.rating?.toFixed(1) || '0.0'}
                                    </div>
                                    <div className="absolute bottom-4 left-4 flex gap-2">
                                        {turf.sports.slice(0, 2).map(s => (
                                            <span key={s} className="px-3 py-1 bg-black/50 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-wider rounded-lg">
                                                {s}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                                <div className="p-6 flex flex-col flex-1">
                                    <h3 className="text-xl font-bold mb-2 text-slate-800 group-hover:text-primary transition">{turf.name}</h3>
                                    <div className="flex items-center text-slate-500 mb-6">
                                        <MapPin size={16} className="mr-1 text-primary" />
                                        <span className="text-sm font-medium">{turf.location.city}</span>
                                    </div>
                                    
                                    <div className="mt-auto flex items-center justify-between">
                                        <div className="flex flex-col">
                                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Starting from</span>
                                            <span className="text-lg font-bold text-slate-900">₹{turf.pricing?.perHour || 'N/A'}</span>
                                        </div>
                                        <Button className="rounded-2xl px-6">View Turf</Button>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                    {turfs.length === 0 && (
                        <div className="py-24 text-center">
                            <div className="bg-slate-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-300">
                                <Search size={40} />
                            </div>
                            <h3 className="text-2xl font-bold text-slate-800 mb-2">No Turfs Found</h3>
                            <p className="text-slate-500">Try adjusting your filters or searching for something else.</p>
                        </div>
                    )}
                </>
            )}
        </div>
    );
};

export default Turfs;
