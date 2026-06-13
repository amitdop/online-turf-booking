import { X, ShieldCheck, CreditCard } from 'lucide-react';
import Button from './Button';

const PaymentModal = ({ isOpen, onClose, onSuccess, amount, turfName }) => {
    if (!isOpen) return null;

    const handlePay = () => {
        // Simulate a small delay
        setTimeout(() => {
            onSuccess({
                razorpay_payment_id: `pay_mock_${Date.now()}`,
                razorpay_order_id: `order_mock_${Date.now()}`,
                razorpay_signature: 'mock_signature'
            });
        }, 1500);
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
            <div className="bg-white w-full max-w-md rounded-3xl overflow-hidden shadow-2xl transform transition-all animate-in zoom-in-95 duration-300">
                {/* Header */}
                <div className="bg-primary p-6 text-white relative">
                    <button onClick={onClose} className="absolute top-4 right-4 hover:bg-white/20 p-1 rounded-full transition">
                        <X size={20} />
                    </button>
                    <div className="flex items-center gap-3 mb-2">
                        <div className="bg-white/20 p-2 rounded-xl">
                            <ShieldCheck size={24} />
                        </div>
                        <span className="font-bold tracking-tight">TurfBooking Secure Pay</span>
                    </div>
                    <p className="text-white/80 text-sm">Payment for {turfName}</p>
                </div>

                {/* Content */}
                <div className="p-8">
                    <div className="text-center mb-8">
                        <span className="text-slate-400 text-sm font-medium uppercase tracking-widest block mb-1">Total Amount</span>
                        <h2 className="text-4xl font-black text-slate-900">₹{amount}</h2>
                    </div>

                    <div className="space-y-4 mb-8">
                        <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                                <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PP" className="w-6" />
                            </div>
                            <div className="flex-1">
                                <p className="text-sm font-bold text-slate-800">Simulated Gateway</p>
                                <p className="text-xs text-slate-500">Test mode enabled</p>
                            </div>
                            <div className="w-5 h-5 rounded-full border-4 border-primary"></div>
                        </div>
                    </div>

                    <Button 
                        className="w-full py-4 text-lg font-bold shadow-lg shadow-primary/20" 
                        onClick={handlePay}
                    >
                        Pay & Confirm Booking
                    </Button>
                    
                    <p className="text-center text-[10px] text-slate-400 mt-6 flex items-center justify-center gap-1 uppercase tracking-widest font-bold">
                        <ShieldCheck size={12} /> 100% Secure Transaction
                    </p>
                </div>
            </div>
        </div>
    );
};

export default PaymentModal;
