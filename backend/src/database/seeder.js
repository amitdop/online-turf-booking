import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.js';
import Turf from '../models/Turf.js';
import connectDB from './db.js';

dotenv.config();

const CITY = 'Nashik';
const CENTER_LATITUDE = 19.9975;
const CENTER_LONGITUDE = 73.7898;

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

const createTurf = (name, description, address, offset, sports, perHour, image, facilities, hours) => ({
    name,
    description,
    address,
    city: CITY,
    location: {
        type: 'Point',
        coordinates: [
            CENTER_LONGITUDE + offset.longitude,
            CENTER_LATITUDE + offset.latitude,
        ],
        address,
        city: CITY,
    },
    sports,
    images: [image],
    facilities,
    operatingHours: hours,
    pricing: {
        perHour,
        twoHours: Math.round(perHour * 1.8),
        threeHours: Math.round(perHour * 2.5),
    },
    rating: 0,
    numReviews: 0,
    isApproved: true,
});

const turfs = [
    createTurf(
        'KickOff Arena',
        'Floodlit five-a-side football turf with changing rooms and comfortable spectator seating.',
        'College Road, Nashik',
        { latitude: 0.006, longitude: 0.004 },
        ['Football'],
        1200,
        'https://images.unsplash.com/photo-1459865264687-595d652de67e?auto=format&fit=crop&q=80',
        ['Floodlights', 'Changing Rooms', 'Parking', 'Drinking Water', 'Bibs Provided'],
        { start: '06:00', end: '23:00' }
    ),
    createTurf(
        'Nashik Cricket Nets',
        'Practice-ready cricket ground with synthetic nets, quality stumps and evening floodlights.',
        'Gangapur Road, Nashik',
        { latitude: 0.012, longitude: -0.008 },
        ['Cricket'],
        900,
        'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&q=80',
        ['Floodlights', 'Practice Nets', 'Changing Rooms', 'Parking'],
        { start: '06:00', end: '22:00' }
    ),
    createTurf(
        'GreenServe Pickleball',
        'Dedicated outdoor pickleball courts with cushioned surfaces and equipment available to rent.',
        'Indira Nagar, Nashik',
        { latitude: -0.005, longitude: 0.013 },
        ['Pickleball'],
        600,
        'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?auto=format&fit=crop&q=80',
        ['Equipment Rental', 'Drinking Water', 'Seating', 'Parking'],
        { start: '07:00', end: '22:00' }
    ),
    createTurf(
        'Sula Football Grounds',
        'Well-maintained seven-a-side artificial grass pitch suited to friendly and league matches.',
        'Trimbak Road, Nashik',
        { latitude: 0.021, longitude: -0.016 },
        ['Football'],
        1500,
        'https://images.unsplash.com/photo-1529900748604-07564a03e7a6?auto=format&fit=crop&q=80',
        ['Floodlights', 'Washrooms', 'Parking', 'First Aid'],
        { start: '06:00', end: '23:00' }
    ),
    createTurf(
        'Boundary Sports Hub',
        'Spacious cricket facility for club practice, complete with net lanes and basic protective gear.',
        'Pathardi Phata, Nashik',
        { latitude: -0.018, longitude: 0.019 },
        ['Cricket'],
        1100,
        'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&q=80',
        ['Practice Nets', 'Floodlights', 'Equipment Rental', 'Parking', 'Washrooms'],
        { start: '05:30', end: '22:00' }
    ),
    createTurf(
        'Rally Point Courts',
        'Two outdoor pickleball courts with clear court markings, shaded seating and beginner-friendly rentals.',
        'Mahatma Nagar, Nashik',
        { latitude: 0.008, longitude: 0.023 },
        ['Pickleball'],
        700,
        'https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?auto=format&fit=crop&q=80',
        ['Equipment Rental', 'Seating', 'Changing Rooms', 'Drinking Water'],
        { start: '06:30', end: '22:00' }
    ),
    createTurf(
        'CityFive Football Park',
        'Compact five-a-side pitch with high perimeter netting, reliable lighting and team changing areas.',
        'Mumbai Naka, Nashik',
        { latitude: -0.011, longitude: -0.004 },
        ['Football'],
        1000,
        'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&q=80',
        ['Floodlights', 'Changing Rooms', 'Bibs Provided', 'Drinking Water'],
        { start: '06:00', end: '23:00' }
    ),
    createTurf(
        'WicketWise Cricket Club',
        'Cricket practice venue offering multiple net lanes, coaching-friendly space and evening sessions.',
        'Satpur, Nashik',
        { latitude: 0.025, longitude: 0.012 },
        ['Cricket'],
        850,
        'https://images.unsplash.com/photo-1566577739112-5180d4bf9390?auto=format&fit=crop&q=80',
        ['Practice Nets', 'Coaching', 'Washrooms', 'Parking'],
        { start: '06:00', end: '21:00' }
    ),
    createTurf(
        'MintLine Pickleball Club',
        'Bright, well-marked pickleball courts with paddles and balls available for players and groups.',
        'Serene Meadows, Nashik',
        { latitude: -0.023, longitude: -0.018 },
        ['Pickleball'],
        650,
        'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?auto=format&fit=crop&q=80',
        ['Equipment Rental', 'Floodlights', 'Seating', 'Parking'],
        { start: '07:00', end: '22:00' }
    ),
    createTurf(
        'AllPlay Sports Arena',
        'A multi-sport artificial turf with football markings and cricket practice facilities for local teams.',
        'Anandvalli, Nashik',
        { latitude: 0.017, longitude: 0.027 },
        ['Football', 'Cricket'],
        1300,
        'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&q=80',
        ['Floodlights', 'Practice Nets', 'Changing Rooms', 'Parking', 'First Aid'],
        { start: '06:00', end: '23:00' }
    ),
];

const importData = async () => {
    try {
        await connectDB();

        const seededUsers = [];
        for (const userData of users) {
            let user = await User.findOne({ email: userData.email });
            if (!user) user = new User(userData);
            else Object.assign(user, userData);
            seededUsers.push(await user.save());
        }

        const ownerId = seededUsers.find((user) => user.role === 'owner')._id;
        for (const turf of turfs) {
            await Turf.findOneAndUpdate(
                { name: turf.name, city: CITY },
                { $set: { ...turf, owner: ownerId } },
                { upsert: true, new: true, runValidators: true, setDefaultsOnInsert: true }
            );
        }

        console.log(`Seeded users and ${turfs.length} turfs in ${CITY}.`);
    } catch (error) {
        console.error('Error seeding data:', error);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
};

await importData();
