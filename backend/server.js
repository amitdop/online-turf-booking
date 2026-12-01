import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import { existsSync } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import connectDB from './src/database/db.js';
import userRoutes from './src/routes/userRoutes.js';
import turfRoutes from './src/routes/turfRoutes.js';
import bookingRoutes from './src/routes/bookingRoutes.js';
import uploadRoutes from './src/routes/uploadRoutes.js';
import paymentRoutes from './src/routes/paymentRoutes.js';
import adminRoutes from './src/routes/adminRoutes.js';
import ownerRoutes from './src/routes/ownerRoutes.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, '.env') });

const app = express();
const frontendDistPath = path.resolve(__dirname, '../frontend/dist');
const serveFrontend = process.env.NODE_ENV === 'production';

if (serveFrontend && !existsSync(path.join(frontendDistPath, 'index.html'))) {
    console.error('Frontend build is missing. Run "npm run build" from the project root.');
    process.exit(1);
}

app.use(cors());
app.use(express.json());

app.use('/api/users', userRoutes);
app.use('/api/turfs', turfRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/upload', uploadRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/owner', ownerRoutes);

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

if (serveFrontend) {
    app.use(express.static(frontendDistPath));

    app.get('/{*path}', (req, res, next) => {
        if (req.path === '/api' || req.path.startsWith('/api/') ||
            req.path === '/uploads' || req.path.startsWith('/uploads/')) {
            return next();
        }

        res.sendFile(path.join(frontendDistPath, 'index.html'), (error) => {
            if (error) next(error);
        });
    });
} else {
    app.get('/', (req, res) => {
        res.send('Online Turf Booking API is running...');
    });
}

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    await connectDB();
    app.listen(PORT, () => {
        console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
    });
};

startServer().catch((error) => {
    console.error(`Server failed to start: ${error.message}`);
    process.exit(1);
});
