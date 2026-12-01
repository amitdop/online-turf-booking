import mongoose from 'mongoose';

const connectDB = async () => {
    const mongoUri = process.env.MONGO_URI ||
        (process.env.NODE_ENV === 'production' ? null : 'mongodb://127.0.0.1:27017/turf_booking');

    if (!mongoUri) {
        throw new Error('MONGO_URI must be set when NODE_ENV is production.');
    }

    const conn = await mongoose.connect(mongoUri);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
};

export default connectDB;
