import crypto from 'crypto';
import dotenv from 'dotenv';
dotenv.config();

// MOCK MODE: Always on for the dummy demo
const isMockMode = true;

const createOrder = async (req, res) => {
    const { amount } = req.body;
    
    // Always return a mock order object for the dummy demo
    return res.json({
        id: `order_mock_${Date.now()}`,
        entity: 'order',
        amount: (amount || 0) * 100,
        amount_paid: 0,
        amount_due: (amount || 0) * 100,
        currency: 'INR',
        receipt: `receipt_${Date.now()}`,
        status: 'created',
        notes: [],
        created_at: Math.floor(Date.now() / 1000)
    });
};

const verifyPayment = async (req, res) => {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

    // In mock mode, we just check if it's a mock order
    if (razorpay_order_id && razorpay_order_id.startsWith('order_mock_')) {
        return res.json({ success: true, message: 'Simulated payment verified' });
    }

    // Fallback for any other requests
    res.json({ success: true, message: 'Payment accepted' });
};

export { createOrder, verifyPayment };
