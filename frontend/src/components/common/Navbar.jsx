import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../../redux/authSlice';
import { LogOut, User as UserIcon } from 'lucide-react';

const Navbar = () => {
    const { userInfo } = useSelector((state) => state.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const logoutHandler = () => {
        dispatch(logout());
        navigate('/login');
    };

    return (
        <header className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <Link to="/" className="text-2xl font-bold text-primary">TurfBooking</Link>
                <nav className="hidden md:flex gap-6">
                    <Link to="/turfs" className="text-gray-600 hover:text-primary transition">Find Turfs</Link>
                    <Link to="/about" className="text-gray-600 hover:text-primary transition">About</Link>
                </nav>
                <div className="flex items-center gap-4">
                    {userInfo ? (
                        <div className="flex items-center gap-4">
                            <Link to="/profile" className="flex items-center gap-2 text-gray-700">
                                <UserIcon size={20} />
                                <span className="hidden sm:inline">{userInfo.name}</span>
                            </Link>
                            <button onClick={logoutHandler} className="text-gray-500 hover:text-red-500">
                                <LogOut size={20} />
                            </button>
                        </div>
                    ) : (
                        <Link to="/login" className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-hover transition">
                            Login
                        </Link>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Navbar;
