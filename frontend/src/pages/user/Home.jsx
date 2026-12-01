import { Link } from 'react-router-dom';
import { Search, Calendar, Star, ArrowRight, Leaf } from 'lucide-react';
import { motion } from 'framer-motion';
import Button from '../../components/ui/Button';

const features = [
    {
        title: 'Find your field',
        description: 'Explore nearby football, cricket, and pickleball facilities in one place.',
        icon: Search,
    },
    {
        title: 'Book in a few taps',
        description: 'Choose a time that works for your team and reserve your next game.',
        icon: Calendar,
    },
    {
        title: 'Play with confidence',
        description: 'Browse clear facility details, amenities, prices, and player reviews.',
        icon: Star,
    },
];

const Home = () => {
    return (
        <div className="flex flex-col gap-14 pb-12">
            <motion.section
                className="grass-stripe-hero relative flex min-h-[500px] items-center justify-center overflow-hidden rounded-[2rem] bg-primary shadow-2xl shadow-primary/15 md:min-h-[560px]"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease: 'easeOut' }}
            >
                <img
                    src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&q=80"
                    alt="Players enjoying a game on a turf field"
                    className="absolute inset-0 h-full w-full object-cover"
                    onError={(event) => {
                        event.currentTarget.src = 'https://images.unsplash.com/photo-1529900748604-07564a03e7a6?auto=format&fit=crop&q=80';
                    }}
                />
                <div className="absolute inset-0 z-10 bg-gradient-to-br from-[#103c25]/90 via-primary/75 to-secondary/55" />
                <div className="relative z-20 max-w-4xl px-6 py-20 text-center text-white">
                    <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-emerald-50 backdrop-blur-md">
                        <Leaf size={15} />
                        Your next game starts here
                    </span>
                    <h1 className="mb-6 text-4xl font-black leading-tight tracking-tight sm:text-5xl md:text-7xl">
                        Make room for a
                        <span className="block text-emerald-200">better game.</span>
                    </h1>
                    <p className="mx-auto mb-9 max-w-2xl text-lg leading-relaxed text-white/85 md:text-xl">
                        Discover quality sports turfs, find a time that works for everyone, and get your team out on the field.
                    </p>
                    <div className="flex flex-col justify-center gap-3 sm:flex-row">
                        <Link to="/turfs">
                            <Button className="flex w-full items-center justify-center gap-2 rounded-full bg-white px-8 py-3.5 text-base font-bold text-primary shadow-xl hover:bg-emerald-50 sm:w-auto">
                                Explore turfs <ArrowRight size={18} />
                            </Button>
                        </Link>
                        <Link to="/about" className="rounded-full border border-white/40 px-8 py-3.5 font-bold text-white transition hover:bg-white/10">
                            How it works
                        </Link>
                    </div>
                </div>
            </motion.section>

            <motion.section
                className="py-4"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={{
                    hidden: {},
                    visible: { transition: { staggerChildren: 0.12 } },
                }}
            >
                <div className="mb-10 text-center">
                    <p className="mb-2 text-xs font-black uppercase tracking-[0.2em] text-primary">Made for game day</p>
                    <h2 className="text-3xl font-black tracking-tight text-slate-900 md:text-4xl">Less planning. More playing.</h2>
                </div>
                <div className="grid gap-6 md:grid-cols-3">
                    {features.map(({ title, description, icon: Icon }) => (
                        <motion.article
                            key={title}
                            variants={{
                                hidden: { opacity: 0, y: 22 },
                                visible: { opacity: 1, y: 0 },
                            }}
                            transition={{ duration: 0.45, ease: 'easeOut' }}
                            className="rounded-3xl border border-emerald-900/5 bg-white p-8 text-center shadow-[0_12px_36px_rgba(20,83,45,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_42px_rgba(20,83,45,0.12)]"
                        >
                            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-accent text-primary">
                                <Icon size={30} />
                            </div>
                            <h3 className="mb-3 text-xl font-bold text-slate-900">{title}</h3>
                            <p className="leading-relaxed text-slate-600">{description}</p>
                        </motion.article>
                    ))}
                </div>
            </motion.section>
        </div>
    );
};

export default Home;
