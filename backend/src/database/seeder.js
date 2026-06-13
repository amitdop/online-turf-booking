import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.js';
import Turf from '../models/Turf.js';
import connectDB from './db.js';

dotenv.config({ path: '../../.env' });

connectDB();

const users = [
    {
        name: 'Admin User',
        email: 'admin@example.com',
        password: 'password123',
        role: 'admin',
    },
    {
        name: 'Turf Owner',
        email: 'owner@example.com',
        password: 'password123',
        role: 'owner',
    },
    {
        name: 'Regular User',
        email: 'user@example.com',
        password: 'password123',
        role: 'user',
    },
];

const turfs = [
    {
        name: 'KickOff Arena',
        description: 'Premium 5v5 artificial grass turf with floodlights and seating area. Ideal for fast-paced matches.',
        location: {
            address: '123 Sports Avenue',
            city: 'Mumbai',
        },
        sports: ['Football', 'Cricket'],
        images: ['https://images.unsplash.com/photo-1459865264687-595d652de67e?auto=format&fit=crop&q=80'],
        facilities: ['Floodlights', 'Washrooms', 'Drinking Water', 'Parking', 'Bibs Provided'],
        operatingHours: { start: '06:00', end: '23:00' },
        pricing: {
            perHour: 1000,
            twoHours: 1800,
            threeHours: 2500
        },
        rating: 4.8,
        numReviews: 124,
        isApproved: true,
    },
    {
        name: 'Smash Court',
        description: 'Professional indoor badminton courts with wooden flooring and excellent lighting.',
        location: {
            address: '45 Fitness Road',
            city: 'Bangalore',
        },
        sports: ['Badminton'],
        images: ['https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&q=80'],
        facilities: ['AC', 'Changing Rooms', 'Pro Shop', 'Locker'],
        operatingHours: { start: '07:00', end: '22:00' },
        pricing: {
            perHour: 500,
            twoHours: 900,
            threeHours: 1200
        },
        rating: 4.5,
        numReviews: 89,
        isApproved: true,
    }
];

const importData = async () => {
    try {
        await User.deleteMany();
        await Turf.deleteMany();

        const createdUsers = await User.create(users);
        const ownerId = createdUsers[1]._id; // Turf Owner

        const sampleTurfs = turfs.map(turf => {
            return { ...turf, owner: ownerId };
        });

        await Turf.insertMany(sampleTurfs);

        console.log('Dummy Data Imported Successfully!');
        process.exit();
    } catch (error) {
        console.error(`Error: ${error}`);
        process.exit(1);
    }
};

importData();
