import Turf from '../models/Turf.js';

// @desc    Fetch all turfs (with pagination and search/filter)
// @route   GET /api/turfs
// @access  Public
const getTurfs = async (req, res) => {
    try {
        const pageSize = 10;
        const page = Number(req.query.pageNumber) || 1;

        const keyword = req.query.keyword
            ? {
                  name: {
                      $regex: req.query.keyword,
                      $options: 'i',
                  },
              }
            : {};
            
        const locationFilter = req.query.location
            ? { 'location.city': { $regex: req.query.location, $options: 'i' } }
            : {};
            
        const sportFilter = req.query.sport
            ? { sports: { $in: [req.query.sport] } }
            : {};

        const filter = { ...keyword, ...locationFilter, ...sportFilter, isApproved: true };

        const count = await Turf.countDocuments(filter);
        const turfs = await Turf.find(filter)
            .limit(pageSize)
            .skip(pageSize * (page - 1));

        res.json({ turfs, page, pages: Math.ceil(count / pageSize) });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Fetch single turf
// @route   GET /api/turfs/:id
// @access  Public
const getTurfById = async (req, res) => {
    try {
        const turf = await Turf.findById(req.params.id).populate('owner', 'name email');

        if (turf) {
            res.json(turf);
        } else {
            res.status(404).json({ message: 'Turf not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a turf
// @route   POST /api/turfs
// @access  Private/Owner
const createTurf = async (req, res) => {
    try {
        const {
            name,
            description,
            location,
            sports,
            images,
            facilities,
            operatingHours,
            pricing,
        } = req.body;

        const turf = new Turf({
            name,
            description,
            location,
            sports,
            images,
            facilities,
            operatingHours,
            pricing,
            owner: req.user._id,
            isApproved: req.user.role === 'admin' // Admins auto-approve
        });

        const createdTurf = await turf.save();
        res.status(201).json(createdTurf);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all turfs (Admin)
// @route   GET /api/turfs/admin/all
// @access  Private/Admin
const getAllTurfsAdmin = async (req, res) => {
    try {
        const turfs = await Turf.find({}).populate('owner', 'name email');
        res.json(turfs);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Approve a turf
// @route   PUT /api/turfs/:id/approve
// @access  Private/Admin
const approveTurf = async (req, res) => {
    try {
        const turf = await Turf.findById(req.params.id);
        if (turf) {
            turf.isApproved = true;
            const updatedTurf = await turf.save();
            res.json(updatedTurf);
        } else {
            res.status(404).json({ message: 'Turf not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get owner's turfs
// @route   GET /api/turfs/owner/my-turfs
// @access  Private/Owner
const getOwnerTurfs = async (req, res) => {
    try {
        const turfs = await Turf.find({ owner: req.user._id });
        res.json(turfs);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete a turf
// @route   DELETE /api/turfs/:id
// @access  Private/Admin
const deleteTurf = async (req, res) => {
    try {
        const turf = await Turf.findById(req.params.id);
        if (turf) {
            await Turf.deleteOne({ _id: turf._id });
            res.json({ message: 'Turf removed' });
        } else {
            res.status(404).json({ message: 'Turf not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create new review
// @route   POST /api/turfs/:id/reviews
// @access  Private
const createTurfReview = async (req, res) => {
    try {
        const { rating, comment } = req.body;

        const turf = await Turf.findById(req.params.id);

        if (turf) {
            const alreadyReviewed = turf.reviews.find(
                (r) => r.user.toString() === req.user._id.toString()
            );

            if (alreadyReviewed) {
                res.status(400).json({ message: 'Turf already reviewed' });
                return;
            }

            const review = {
                name: req.user.name,
                rating: Number(rating),
                comment,
                user: req.user._id,
            };

            turf.reviews.push(review);
            turf.numReviews = turf.reviews.length;
            turf.rating = turf.reviews.reduce((acc, item) => item.rating + acc, 0) / turf.reviews.length;

            await turf.save();
            res.status(201).json({ message: 'Review added' });
        } else {
            res.status(404).json({ message: 'Turf not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export { getTurfs, getTurfById, createTurf, getAllTurfsAdmin, approveTurf, getOwnerTurfs, deleteTurf, createTurfReview };
