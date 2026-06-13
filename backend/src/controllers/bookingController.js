import Booking from '../models/Booking.js';
import Turf from '../models/Turf.js';
// import Razorpay from 'razorpay';

// @desc    Create new booking
// @route   POST /api/bookings
// @access  Private
const addBookingItems = async (req, res) => {
    try {
        const {
            turf,
            date,
            slot,
            totalPrice,
            paymentMethod,
        } = req.body;

        if (!turf || !date || !slot) {
            res.status(400).json({ message: 'No booking details' });
            return;
        }

        // Check if slot is already booked for that date
        const existingBooking = await Booking.findOne({
            turf,
            date,
            status: { $ne: 'cancelled' },
            'slot.startTime': { $lt: slot.endTime },
            'slot.endTime': { $gt: slot.startTime }
        });

        if (existingBooking) {
            res.status(400).json({ message: 'Slot already booked for this date' });
            return;
        }

        const booking = new Booking({
            user: req.user._id,
            turf,
            date,
            slot,
            totalPrice,
            paymentMethod,
        });

        const createdBooking = await booking.save();
        res.status(201).json(createdBooking);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get booking by ID
// @route   GET /api/bookings/:id
// @access  Private
const getBookingById = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id)
            .populate('user', 'name email')
            .populate('turf', 'name location images');

        if (booking) {
            res.json(booking);
        } else {
            res.status(404).json({ message: 'Booking not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create Razorpay Order
// @route   POST /api/bookings/:id/pay
// @access  Private
const createRazorpayOrder = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id);

        if (booking) {
            const amount = booking.totalPrice * 100; // in paisa
            
            // Dummy order response since we don't need real keys
            const order = { id: `order_dummy_${Date.now()}`, amount, currency: "INR" };
            
            res.json(order);
        } else {
            res.status(404).json({ message: 'Booking not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all bookings
// @route   GET /api/bookings
// @access  Private/Admin
const getBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({})
            .populate('user', 'id name')
            .populate('turf', 'name location');
        res.json(bookings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get owner's bookings
// @route   GET /api/bookings/owner
// @access  Private/Owner
const getOwnerBookings = async (req, res) => {
    try {
        const turfs = await Turf.find({ owner: req.user._id });
        const turfIds = turfs.map(t => t._id);
        const bookings = await Booking.find({ turf: { $in: turfIds } })
            .populate('user', 'id name email')
            .populate('turf', 'name location');
        res.json(bookings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get logged in user bookings
// @route   GET /api/bookings/mybookings
// @access  Private
const getMyBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({ user: req.user._id }).populate('turf', 'name location');
        res.json(bookings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update booking status
// @route   PUT /api/bookings/:id/status
// @access  Private
const updateBookingStatus = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id);
        if (booking) {
            booking.status = req.body.status || booking.status;
            if (req.body.isPaid !== undefined) {
                booking.isPaid = req.body.isPaid;
                booking.paidAt = Date.now();
            }
            if (req.body.paymentId) {
                booking.paymentResult = {
                    id: req.body.paymentId,
                    status: 'success',
                    update_time: Date.now().toString()
                };
            }
            const updatedBooking = await booking.save();
            res.json(updatedBooking);
        } else {
            res.status(404).json({ message: 'Booking not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export { addBookingItems, getBookingById, createRazorpayOrder, getBookings, getOwnerBookings, getMyBookings, updateBookingStatus };
