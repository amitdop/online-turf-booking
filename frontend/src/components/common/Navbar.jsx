import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../../redux/authSlice';
import { LayoutDashboard, LogOut, User as UserIcon } from 'lucide-react';

const Navbar = () => {
    const { userInfo } = useSelector((state) => state.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const logoutHandler = () => {
        dispatch(logout());
        navigate('/login');
    };

    return (
        <header className="sticky top-0 z-50 border-b border-emerald-100/80 bg-background/90 backdrop-blur-xl">
            <div className="container mx-auto flex h-[72px] items-center justify-between px-4">
                <Link to="/" className="text-2xl font-black tracking-tight text-primary">
                    Turf<span className="text-secondary">Booking</span>
                </Link>
                <nav className="hidden items-center gap-2 rounded-full bg-white/80 p-1.5 shadow-sm ring-1 ring-emerald-900/5 md:flex">
                    <Link to="/turfs" className="rounded-full px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-accent hover:text-primary">Find Turfs</Link>
                    <Link to="/about" className="rounded-full px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-accent hover:text-primary">About</Link>
                </nav>
                <Link to="/turfs" className="rounded-full px-3 py-2 text-sm font-bold text-primary transition hover:bg-accent md:hidden">
                    Turfs
                </Link>
                <div className="flex items-center gap-3">
                    {userInfo ? (
                        <div className="flex items-center gap-4">
                            {userInfo.role === 'owner' && (
                                <Link to="/owner/dashboard" aria-label="Owner dashboard" title="Owner dashboard" className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-accent hover:text-primary">
                                    <LayoutDashboard size={18} />
                                    <span className="hidden lg:inline">Owner dashboard</span>
                                </Link>
                            )}
                            <Link to="/profile" className="flex items-center gap-2 rounded-full bg-white px-3 py-2 text-sm font-semibold text-slate-700 ring-1 ring-emerald-900/5 transition hover:text-primary">
                                <UserIcon size={20} />
                                <span className="hidden sm:inline">{userInfo.name}</span>
                            </Link>
                            <button aria-label="Log out" onClick={logoutHandler} className="rounded-full p-2 text-slate-500 transition hover:bg-rose-50 hover:text-red-500">
                                <LogOut size={20} />
                            </button>
                        </div>
                    ) : (
                        <Link to="/login" className="rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-primary/15 transition hover:-translate-y-0.5 hover:bg-primary-hover">
                            Login
                        </Link>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Navbar;
