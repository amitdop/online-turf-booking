import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { setCredentials } from '../../redux/authSlice';
import { User, Mail, Lock, Phone, Trophy, Users, ArrowRight, Loader2, AlertCircle } from 'lucide-react';
import Button from '../../components/ui/Button';
import toast from 'react-hot-toast';
import api from '../../utils/api';

const Register = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        role: 'user',
        phone: ''
    });
    const [errors, setErrors] = useState({});
    const [isLoading, setIsLoading] = useState(false);

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const { userInfo } = useSelector((state) => state.auth);

    useEffect(() => {
        if (userInfo) {
            navigate(userInfo.role === 'owner' ? '/owner/turfs' : '/');
        }
    }, [navigate, userInfo]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        if (errors[e.target.name]) {
            setErrors({ ...errors, [e.target.name]: null });
        }
    };

    const validateForm = () => {
        const newErrors = {};
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phoneRegex = /^[0-9]{10}$/;

        if (!formData.name.trim()) {
            newErrors.name = 'Full name is required';
        } else if (formData.name.trim().length < 3) {
            newErrors.name = 'Name must be at least 3 characters';
        }

        if (!formData.email.trim()) {
            newErrors.email = 'Email address is required';
        } else if (!emailRegex.test(formData.email)) {
            newErrors.email = 'Please enter a valid email address';
        }

        const cleanPhone = formData.phone.replace(/[\s-]/g, '');
        if (!formData.phone.trim()) {
            newErrors.phone = 'Phone number is required';
        } else if (!phoneRegex.test(cleanPhone)) {
            newErrors.phone = 'Please enter a valid 10-digit phone number';
        }

        if (!formData.password) {
            newErrors.password = 'Password is required';
        } else if (formData.password.length < 6) {
            newErrors.password = 'Password must be at least 6 characters';
        }

        if (!formData.confirmPassword) {
            newErrors.confirmPassword = 'Please confirm your password';
        } else if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = 'Passwords do not match';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!validateForm()) {
            toast.error('Please correct the validation errors');
            return;
        }
        
        setIsLoading(true);
        try {
            const { data } = await api.post('/users', formData);
            dispatch(setCredentials({ ...data }));
            toast.success('Account created successfully!');
            navigate(data.role === 'owner' ? '/owner/turfs' : '/');
        } catch (err) {
            toast.error(err?.response?.data?.message || 'Registration failed');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-[90vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-background">
            <div className="max-w-xl w-full space-y-8 bg-white p-10 rounded-[3rem] shadow-2xl shadow-primary/5 border border-slate-100">
                <div className="text-center">
                    <h2 className="mt-6 text-4xl font-black text-slate-900 tracking-tight">
                        Create Account
                    </h2>
                    <p className="mt-2 text-sm text-slate-500 font-medium">
                        Join our community of sports enthusiasts
                    </p>
                </div>

                <div className="flex p-1.5 bg-slate-50 rounded-2xl mb-8">
                    <button 
                        onClick={() => setFormData({...formData, role: 'user'})}
                        className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-black transition-all ${formData.role === 'user' ? 'bg-white shadow-lg text-primary' : 'text-slate-400 hover:text-slate-600'}`}
                    >
                        <Users size={18} /> I'm a Player
                    </button>
                    <button 
                        onClick={() => setFormData({...formData, role: 'owner'})}
                        className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-black transition-all ${formData.role === 'owner' ? 'bg-white shadow-lg text-primary' : 'text-slate-400 hover:text-slate-600'}`}
                    >
                        <Trophy size={18} /> I'm a Turf Owner
                    </button>
                </div>
                
                <form className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6" onSubmit={handleSubmit} noValidate>
                    <div className="group">
                        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Full Name</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-primary transition">
                                <User size={18} />
                            </div>
                            <input
                                name="name"
                                type="text"
                                className={`block w-full pl-11 pr-4 py-4 bg-slate-50 border-2 rounded-2xl outline-none transition font-medium text-slate-700 ${errors.name ? 'border-rose-500 focus:ring-rose-500/20' : 'border-transparent focus:ring-primary/20'}`}
                                placeholder="John Doe"
                                value={formData.name}
                                onChange={handleChange}
                            />
                        </div>
                        {errors.name && (
                            <p className="mt-1.5 ml-2 text-xs font-bold text-rose-600 flex items-center gap-1">
                                <AlertCircle size={14} /> {errors.name}
                            </p>
                        )}
                    </div>

                    <div className="group">
                        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Email Address</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-primary transition">
                                <Mail size={18} />
                            </div>
                            <input
                                name="email"
                                type="email"
                                className={`block w-full pl-11 pr-4 py-4 bg-slate-50 border-2 rounded-2xl outline-none transition font-medium text-slate-700 ${errors.email ? 'border-rose-500 focus:ring-rose-500/20' : 'border-transparent focus:ring-primary/20'}`}
                                placeholder="john@example.com"
                                value={formData.email}
                                onChange={handleChange}
                            />
                        </div>
                        {errors.email && (
                            <p className="mt-1.5 ml-2 text-xs font-bold text-rose-600 flex items-center gap-1">
                                <AlertCircle size={14} /> {errors.email}
                            </p>
                        )}
                    </div>

                    <div className="group">
                        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Phone Number</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-primary transition">
                                <Phone size={18} />
                            </div>
                            <input
                                name="phone"
                                type="tel"
                                className={`block w-full pl-11 pr-4 py-4 bg-slate-50 border-2 rounded-2xl outline-none transition font-medium text-slate-700 ${errors.phone ? 'border-rose-500 focus:ring-rose-500/20' : 'border-transparent focus:ring-primary/20'}`}
                                placeholder="9876543210"
                                value={formData.phone}
                                onChange={handleChange}
                            />
                        </div>
                        {errors.phone && (
                            <p className="mt-1.5 ml-2 text-xs font-bold text-rose-600 flex items-center gap-1">
                                <AlertCircle size={14} /> {errors.phone}
                            </p>
                        )}
                    </div>

                    <div className="group">
                        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Create Password</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-primary transition">
                                <Lock size={18} />
                            </div>
                            <input
                                name="password"
                                type="password"
                                className={`block w-full pl-11 pr-4 py-4 bg-slate-50 border-2 rounded-2xl outline-none transition font-medium text-slate-700 ${errors.password ? 'border-rose-500 focus:ring-rose-500/20' : 'border-transparent focus:ring-primary/20'}`}
                                placeholder="••••••••"
                                value={formData.password}
                                onChange={handleChange}
                            />
                        </div>
                        {errors.password && (
                            <p className="mt-1.5 ml-2 text-xs font-bold text-rose-600 flex items-center gap-1">
                                <AlertCircle size={14} /> {errors.password}
                            </p>
                        )}
                    </div>

                    <div className="group md:col-span-2">
                        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Confirm Password</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-primary transition">
                                <Lock size={18} />
                            </div>
                            <input
                                name="confirmPassword"
                                type="password"
                                className={`block w-full pl-11 pr-4 py-4 bg-slate-50 border-2 rounded-2xl outline-none transition font-medium text-slate-700 ${errors.confirmPassword ? 'border-rose-500 focus:ring-rose-500/20' : 'border-transparent focus:ring-primary/20'}`}
                                placeholder="••••••••"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                            />
                        </div>
                        {errors.confirmPassword && (
                            <p className="mt-1.5 ml-2 text-xs font-bold text-rose-600 flex items-center gap-1">
                                <AlertCircle size={14} /> {errors.confirmPassword}
                            </p>
                        )}
                    </div>

                    <div className="md:col-span-2 mt-4">
                        <Button
                            type="submit"
                            className="w-full py-4 text-lg font-black rounded-2xl shadow-xl shadow-primary/20 flex items-center justify-center gap-2"
                            disabled={isLoading}
                        >
                            {isLoading ? (
                                <Loader2 className="animate-spin" size={20} />
                            ) : (
                                <>Create Account <ArrowRight size={20} /></>
                            )}
                        </Button>
                    </div>

                    <div className="md:col-span-2 text-center mt-4">
                        <p className="text-sm text-slate-500 font-medium">
                            Already have an account?{' '}
                            <Link to="/login" className="font-black text-primary hover:text-primary-hover transition underline-offset-4 hover:underline">
                                Sign In Instead
                            </Link>
                        </p>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Register;
