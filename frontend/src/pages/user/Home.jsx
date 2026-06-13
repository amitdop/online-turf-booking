import { Link } from 'react-router-dom';
import { Search, Calendar, Star } from 'lucide-react';
import Button from '../../components/ui/Button';

const Home = () => {
    return (
        <div className="flex flex-col gap-12 pb-12">
            {/* Hero Section */}
            <section className="relative h-[500px] flex items-center justify-center rounded-3xl overflow-hidden glass-card">
                <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-secondary/80 z-10"></div>
                <img 
                    src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&q=80" 
                    alt="Turf" 
                    className="absolute inset-0 w-full h-full object-cover"
                    onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1529900748604-07564a03e7a6?auto=format&fit=crop&q=80' }}
                />
                <div className="relative z-20 text-center text-white px-4">
                    <h1 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight">Book Your Perfect Turf</h1>
                    <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto opacity-90">Find and book premium sports facilities in your city instantly. No more waiting.</p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link to="/turfs">
                            <Button className="bg-white text-primary hover:bg-gray-100 text-lg px-8 py-3 rounded-full shadow-lg">Explore Turfs</Button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="py-12">
                <h2 className="text-3xl font-bold text-center mb-12 text-slate-800">Why Choose Us?</h2>
                <div className="grid md:grid-cols-3 gap-8">
                    <div className="glass-card p-8 rounded-2xl text-center transform hover:-translate-y-2 transition duration-300">
                        <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-primary">
                            <Search size={32} />
                        </div>
                        <h3 className="text-xl font-bold mb-4 text-slate-800">Easy Search</h3>
                        <p className="text-gray-600">Find turfs based on location, sports, and availability with our powerful search.</p>
                    </div>
                    <div className="glass-card p-8 rounded-2xl text-center transform hover:-translate-y-2 transition duration-300">
                        <div className="bg-secondary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-secondary">
                            <Calendar size={32} />
                        </div>
                        <h3 className="text-xl font-bold mb-4 text-slate-800">Instant Booking</h3>
                        <p className="text-gray-600">Book your preferred slots instantly with real-time availability checking.</p>
                    </div>
                    <div className="glass-card p-8 rounded-2xl text-center transform hover:-translate-y-2 transition duration-300">
                        <div className="bg-accent/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-accent">
                            <Star size={32} />
                        </div>
                        <h3 className="text-xl font-bold mb-4 text-slate-800">Verified Turfs</h3>
                        <p className="text-gray-600">All our listed facilities are verified for quality and customer satisfaction.</p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
