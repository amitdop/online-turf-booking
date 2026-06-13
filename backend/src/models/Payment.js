import mongoose from 'mongoose';

const paymentSchema = mongoose.Schema(
    {
        user: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'User' },
        booking: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'Booking' },
        razorpayOrderId: { type: String, required: true },
        razorpayPaymentId: { type: String },
        razorpaySignature: { type: String },
        amount: { type: Number, required: true },
        status: { type: String, enum: ['created', 'success', 'failed'], default: 'created' },
    },
    { timestamps: true }
);

const Payment = mongoose.model('Payment', paymentSchema);
export default Payment;
