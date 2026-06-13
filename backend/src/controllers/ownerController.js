import Turf from '../models/Turf.js';
import Booking from '../models/Booking.js';

// @desc    Get owner stats
// @route   GET /api/owner/stats
// @access  Private/Owner
const getOwnerStats = async (req, res) => {
    try {
        const turfs = await Turf.find({ owner: req.user._id });
        const turfIds = turfs.map(t => t._id);

        // Only count paid bookings for turfs that still exist
        const bookings = await Booking.find({ 
            turf: { $in: turfIds }, 
            isPaid: true 
        });

        const totalRevenue = bookings.reduce((acc, booking) => acc + booking.totalPrice, 0);
        const totalBookings = bookings.length;
        const totalTurfs = turfs.length;

        // Calculate average rating across existing turfs
        const totalRating = turfs.reduce((acc, turf) => acc + (turf.rating || 0), 0);
        const avgRating = totalTurfs > 0 ? totalRating / totalTurfs : 0;

        res.json({
            totalRevenue,
            totalBookings,
            totalTurfs,
            avgRating
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export { getOwnerStats };
