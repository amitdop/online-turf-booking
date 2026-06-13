import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(process.cwd(), '.env') });

const clearDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected');
        await mongoose.connection.db.collection('turfs').deleteMany({});
        await mongoose.connection.db.collection('bookings').deleteMany({});
        console.log('Data cleared');
        process.exit();
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

clearDB();
