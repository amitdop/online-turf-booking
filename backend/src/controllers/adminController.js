import User from '../models/User.js';
import Turf from '../models/Turf.js';
import Booking from '../models/Booking.js';

// @desc    Get Admin Dashboard Stats
// @route   GET /api/admin/stats
// @access  Private/Admin
const getAdminStats = async (req, res) => {
    try {
        const turfs = await Turf.find({});
        const turfIds = turfs.map(t => t._id);
        
        const totalUsers = await User.countDocuments();
        const totalTurfs = turfs.length;
        
        // Only count bookings for turfs that still exist
        const validBookings = await Booking.find({ 
            turf: { $in: turfIds },
            status: { $ne: 'cancelled' } 
        });
        
        const totalBookings = validBookings.length;
        const totalRevenue = validBookings.reduce((acc, curr) => acc + curr.totalPrice, 0);

        // Calculate Monthly Trends (Growth)
        const now = new Date();
        const currentMonth = now.getMonth();
        const currentYear = now.getFullYear();
        
        const lastMonthDate = new Date();
        lastMonthDate.setMonth(now.getMonth() - 1);
        const lastMonth = lastMonthDate.getMonth();
        const lastMonthYear = lastMonthDate.getFullYear();

        const currentMonthBookings = validBookings.filter(b => {
            const d = new Date(b.paidAt || b.createdAt);
            return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
        });

        const lastMonthBookings = validBookings.filter(b => {
            const d = new Date(b.paidAt || b.createdAt);
            return d.getMonth() === lastMonth && d.getFullYear() === lastMonthYear;
        });

        const currentMonthRev = currentMonthBookings.reduce((acc, curr) => acc + curr.totalPrice, 0);
        const lastMonthRev = lastMonthBookings.reduce((acc, curr) => acc + curr.totalPrice, 0);

        const calculateGrowth = (current, last) => {
            if (last === 0) return current > 0 ? 100 : 0;
            return ((current - last) / last) * 100;
        };

        const revenueGrowth = calculateGrowth(currentMonthRev, lastMonthRev);
        const bookingGrowth = calculateGrowth(currentMonthBookings.length, lastMonthBookings.length);

        // Calculate monthly data for chart (already done, but keeping it integrated)
        const monthlyData = [];
        const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        
        for (let i = 5; i >= 0; i--) {
            const date = new Date();
            date.setMonth(date.getMonth() - i);
            const m = date.getMonth();
            const y = date.getFullYear();
            
            const mRev = validBookings
                .filter(b => {
                    const bDate = new Date(b.paidAt || b.createdAt);
                    return bDate.getMonth() === m && bDate.getFullYear() === y;
                })
                .reduce((acc, curr) => acc + curr.totalPrice, 0);
            
            monthlyData.push({
                name: monthNames[m],
                revenue: mRev
            });
        }

        res.json({
            totalUsers,
            totalTurfs,
            totalBookings,
            totalRevenue,
            monthlyData,
            trends: {
                revenue: {
                    value: `${revenueGrowth.toFixed(1)}%`,
                    isUp: revenueGrowth >= 0
                },
                bookings: {
                    value: `${bookingGrowth.toFixed(1)}%`,
                    isUp: bookingGrowth >= 0
                }
            }
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Cleanup orphaned bookings (where turf is deleted)
// @route   DELETE /api/admin/cleanup-bookings
// @access  Private/Admin
const cleanupBookings = async (req, res) => {
    try {
        const turfs = await Turf.find({});
        const turfIds = turfs.map(t => t._id);
        
        // Delete any booking where the turf ID is NOT in the list of existing turfs
        const result = await Booking.deleteMany({ turf: { $nin: turfIds } });
        
        res.json({ message: `Successfully removed ${result.deletedCount} orphaned bookings` });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export { getAdminStats, cleanupBookings };
