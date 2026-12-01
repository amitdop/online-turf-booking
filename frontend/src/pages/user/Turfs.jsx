import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { LocateFixed, MapPin, Search, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import api, { getAssetUrl } from '../../utils/api';
import Button from '../../components/ui/Button';

const sports = ['Football', 'Cricket', 'Pickleball'];

const Turfs = () => {
    const [turfs, setTurfs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [search, setSearch] = useState('');
    const [sport, setSport] = useState('');
    const [coordinates, setCoordinates] = useState(null);
    const [locationMessage, setLocationMessage] = useState('');
    const [retryKey, setRetryKey] = useState(0);

    useEffect(() => {
        let isCurrentRequest = true;

        const fetchTurfs = async () => {
            setLoading(true);
            setError('');

            try {
                const params = {
                    search: search.trim() || undefined,
                    sport: sport || undefined,
                };
                const endpoint = coordinates ? '/turfs/nearby' : '/turfs';

                if (coordinates) {
                    params.lat = coordinates.latitude;
                    params.lng = coordinates.longitude;
                    params.radius = 15;
                }

                const { data } = await api.get(endpoint, { params });
                if (isCurrentRequest) setTurfs(data.turfs || []);
            } catch (requestError) {
                if (isCurrentRequest) {
                    setError(
                        requestError.response?.data?.message ||
                        'We could not load turfs right now. Please try again.'
                    );
                }
            } finally {
                if (isCurrentRequest) setLoading(false);
            }
        };

        fetchTurfs();
        return () => {
            isCurrentRequest = false;
        };
    }, [search, sport, coordinates, retryKey]);

    const useCurrentLocation = () => {
        if (!navigator.geolocation) {
            setLocationMessage('Location is unavailable in this browser. Search by turf name or city instead.');
            return;
        }

        setLocationMessage('');
        navigator.geolocation.getCurrentPosition(
            ({ coords }) => {
                setCoordinates({
                    latitude: coords.latitude,
                    longitude: coords.longitude,
                });
            },
            () => {
                setCoordinates(null);
                setLocationMessage('We could not access your location. Search by turf name or city instead.');
            },
            { enableHighAccuracy: true, timeout: 10000 }
        );
    };

    const clearLocation = () => {
        setCoordinates(null);
        setLocationMessage('');
    };

    return (
        <div className="py-8">
            <div className="mb-10">
                <h1 className="text-4xl font-bold text-slate-900 mb-2">Find Your Perfect Turf</h1>
                <p className="text-slate-500">Discover and book premium sports facilities near you.</p>
            </div>

            <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 mb-8 space-y-5">
                <div className="flex flex-col lg:flex-row gap-4">
                    <label className="relative flex-1">
                        <span className="sr-only">Search by turf name, city, or address</span>
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input
                            type="search"
                            placeholder="Search by turf name or city..."
                            className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition"
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                        />
                    </label>
                    <Button type="button" className="flex items-center justify-center gap-2" onClick={useCurrentLocation}>
                        <LocateFixed size={18} />
                        Use my current location
                    </Button>
                    {coordinates && (
                        <button
                            type="button"
                            onClick={clearLocation}
                            className="px-4 py-2 text-sm font-semibold text-primary hover:underline"
                        >
                            Clear location
                        </button>
                    )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                    <span className="mr-1 text-sm font-semibold text-slate-500">Sport:</span>
                    <button
                        type="button"
                        onClick={() => setSport('')}
                        aria-pressed={!sport}
                        className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                            !sport ? 'bg-primary text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                    >
                        All sports
                    </button>
                    {sports.map((item) => (
                        <button
                            key={item}
                            type="button"
                            onClick={() => setSport(sport === item ? '' : item)}
                            aria-pressed={sport === item}
                            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                                sport === item ? 'bg-primary text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                            }`}
                        >
                            {item}
                        </button>
                    ))}
                </div>

                {locationMessage && (
                    <p role="status" className="text-sm text-amber-700">{locationMessage}</p>
                )}
            </div>

            {loading ? (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4" aria-label="Loading turfs">
                    {[1, 2, 3, 4, 5, 6].map((item) => (
                        <div key={item} className="overflow-hidden rounded-3xl border border-slate-100 bg-white">
                            <div className="h-56 animate-pulse bg-slate-100" />
                            <div className="space-y-3 p-6">
                                <div className="h-5 w-3/4 animate-pulse rounded bg-slate-100" />
                                <div className="h-4 w-1/2 animate-pulse rounded bg-slate-100" />
                                <div className="h-10 animate-pulse rounded-xl bg-slate-100" />
                            </div>
                        </div>
                    ))}
                </div>
            ) : error ? (
                <div role="alert" className="rounded-3xl border border-rose-100 bg-rose-50 px-6 py-16 text-center">
                    <h2 className="mb-2 text-2xl font-bold text-slate-800">Something went wrong</h2>
                    <p className="mb-6 text-slate-600">{error}</p>
                    <Button type="button" onClick={() => setRetryKey((value) => value + 1)}>Try again</Button>
                </div>
            ) : turfs.length ? (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
                    {turfs.map((turf, index) => (
                        <motion.div
                            key={turf._id}
                            initial={{ opacity: 0, y: 18 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.24) }}
                            layout
                        >
                            <Link
                                to={`/turfs/${turf._id}`}
                                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-emerald-900/5 bg-white transition duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/10"
                            >
                                <div className="relative h-56 overflow-hidden">
                                    <img
                                        src={getAssetUrl(
                                            turf.images?.[0] ||
                                            'https://images.unsplash.com/photo-1459865264687-595d652de67e?auto=format&fit=crop&q=80'
                                        )}
                                        alt={turf.name}
                                        className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                                        onError={(event) => {
                                            event.currentTarget.src = 'https://images.unsplash.com/photo-1459865264687-595d652de67e?auto=format&fit=crop&q=80';
                                        }}
                                    />
                                    <div className="absolute right-4 top-4 flex items-center gap-1 rounded-2xl bg-white/95 px-3 py-1.5 text-sm font-bold text-slate-800 shadow-sm">
                                        <Star size={16} className="fill-yellow-400 text-yellow-400" />
                                        {turf.rating?.toFixed(1) || '0.0'}
                                    </div>
                                    {Number.isFinite(turf.distanceKm) && (
                                        <div className="absolute left-4 top-4 flex items-center gap-1 rounded-full bg-white/95 px-3 py-1.5 text-sm font-bold text-primary shadow-sm">
                                            <MapPin size={15} />
                                            {turf.distanceKm.toFixed(1)} km away
                                        </div>
                                    )}
                                    <div className="absolute bottom-4 left-4 flex gap-2">
                                        {(turf.sports || []).slice(0, 2).map((item) => (
                                            <span key={item} className="rounded-lg bg-black/50 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
                                                {item}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                                <div className="flex flex-1 flex-col p-6">
                                    <h2 className="mb-2 text-xl font-bold text-slate-800 transition group-hover:text-primary">{turf.name}</h2>
                                    <div className="mb-6 flex items-center text-slate-500">
                                        <MapPin size={16} className="mr-1 text-primary" />
                                        <span className="text-sm font-medium">{turf.city || turf.location?.city}</span>
                                    </div>
                                    <div className="mt-auto flex items-center justify-between">
                                        <div className="flex flex-col">
                                            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Starting from</span>
                                            <span className="text-lg font-bold text-slate-900">₹{turf.pricing?.perHour || 'N/A'}</span>
                                        </div>
                                        <span className="rounded-xl bg-primary px-4 py-2 font-semibold text-white transition group-hover:bg-primary-hover">
                                            View Turf
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            ) : (
                <div className="py-24 text-center">
                    <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-slate-50 text-slate-300">
                        <Search size={40} />
                    </div>
                    <h2 className="mb-2 text-2xl font-bold text-slate-800">
                        {coordinates ? 'No turfs found nearby' : 'No turfs found'}
                    </h2>
                    <p className="text-slate-500">Try another search or change your sport filter.</p>
                </div>
            )}
        </div>
    );
};

export default Turfs;
