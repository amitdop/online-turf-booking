import Turf from '../models/Turf.js';

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const withLocationFields = (turf) => {
    const legacyLocation = turf.location?.type === 'Point' ? null : turf.location;
    return {
        ...turf,
        address: turf.address || legacyLocation?.address || turf.location?.address,
        city: turf.city || legacyLocation?.city || turf.location?.city,
    };
};

const getSearchFilter = (search) => {
    if (!search) return null;

    const expression = new RegExp(escapeRegex(search), 'i');
    return {
        $or: [
            { name: expression },
            { city: expression },
            { address: expression },
            { 'location.city': expression },
            { 'location.address': expression },
        ],
    };
};

// @desc    Fetch all turfs (with pagination and search/filter)
// @route   GET /api/turfs
// @access  Public
const getTurfs = async (req, res) => {
    try {
        const pageSize = 10;
        const page = Number(req.query.pageNumber) || 1;

        const searchFilter = getSearchFilter(req.query.search);
        const keywordFilter = req.query.keyword
            ? { name: new RegExp(escapeRegex(req.query.keyword), 'i') }
            : null;
        const cityFilter = req.query.location
            ? {
                  $or: [
                      { city: new RegExp(escapeRegex(req.query.location), 'i') },
                      { 'location.city': new RegExp(escapeRegex(req.query.location), 'i') },
                  ],
              }
            : null;
        const sportFilter = req.query.sport
            ? { sports: new RegExp(`^${escapeRegex(req.query.sport)}$`, 'i') }
            : null;

        const filter = { isApproved: true };
        const conditions = [searchFilter, keywordFilter, cityFilter, sportFilter].filter(Boolean);
        if (conditions.length) filter.$and = conditions;

        const count = await Turf.countDocuments(filter);
        const turfs = (await Turf.find(filter)
            .limit(pageSize)
            .skip(pageSize * (page - 1))
            .lean()).map(withLocationFields);

        res.json({ turfs, page, pages: Math.ceil(count / pageSize) });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Fetch approved turfs near a coordinate
// @route   GET /api/turfs/nearby
// @access  Public
const getNearbyTurfs = async (req, res) => {
    const latValue = req.query.lat;
    const lngValue = req.query.lng;
    const lat = Number(req.query.lat);
    const lng = Number(req.query.lng);
    const radius = req.query.radius === undefined ? 15 : Number(req.query.radius);

    if (
        typeof latValue !== 'string' ||
        latValue.trim() === '' ||
        typeof lngValue !== 'string' ||
        lngValue.trim() === '' ||
        !Number.isFinite(lat) ||
        lat < -90 ||
        lat > 90 ||
        !Number.isFinite(lng) ||
        lng < -180 ||
        lng > 180 ||
        !Number.isFinite(radius) ||
        radius <= 0
    ) {
        return res.status(400).json({ message: 'Valid latitude, longitude, and positive radius are required' });
    }

    try {
        const query = { isApproved: true, 'location.type': 'Point' };
        if (req.query.sport) {
            query.sports = new RegExp(`^${escapeRegex(req.query.sport)}$`, 'i');
        }

        const searchFilter = getSearchFilter(req.query.search);
        const pipeline = [
            {
                $geoNear: {
                    near: { type: 'Point', coordinates: [lng, lat] },
                    key: 'location',
                    distanceField: 'distanceMeters',
                    maxDistance: radius * 1000,
                    spherical: true,
                    query,
                },
            },
        ];
        if (searchFilter) pipeline.push({ $match: searchFilter });
        pipeline.push(
            { $addFields: { distanceKm: { $divide: ['$distanceMeters', 1000] } } },
            { $project: { distanceMeters: 0 } }
        );

        const turfs = (await Turf.aggregate(pipeline)).map(withLocationFields);
        res.json({ turfs });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Fetch single turf
// @route   GET /api/turfs/:id
// @access  Public
const getTurfById = async (req, res) => {
    try {
        const turf = await Turf.findById(req.params.id)
            .populate('owner', 'name email')
            .lean();

        if (turf) {
            res.json(withLocationFields(turf));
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

        const address = req.body.address || location?.address;
        const city = req.body.city || location?.city;
        const suppliedCoordinates = Array.isArray(location?.coordinates)
            ? location.coordinates
            : location?.coordinates && typeof location.coordinates === 'object'
              ? [location.coordinates.lng, location.coordinates.lat]
              : [req.body.longitude ?? req.body.lng, req.body.latitude ?? req.body.lat];
        const [longitude, latitude] = suppliedCoordinates.map(Number);

        if (
            !address ||
            !city ||
            suppliedCoordinates.length !== 2 ||
            suppliedCoordinates.some((coordinate) =>
                coordinate === undefined ||
                coordinate === null ||
                coordinate === '' ||
                typeof coordinate === 'boolean'
            ) ||
            !Number.isFinite(latitude) ||
            latitude < -90 ||
            latitude > 90 ||
            !Number.isFinite(longitude) ||
            longitude < -180 ||
            longitude > 180
        ) {
            return res.status(400).json({
                message: 'Address, city, and valid latitude/longitude coordinates are required',
            });
        }

        const turf = new Turf({
            name,
            description,
            location: {
                type: 'Point',
                coordinates: [longitude, latitude],
                address,
                city,
            },
            address,
            city,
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
        const turfs = await Turf.find({}).populate('owner', 'name email').lean();
        res.json(turfs.map(withLocationFields));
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
        const turfs = await Turf.find({ owner: req.user._id }).lean();
        res.json(turfs.map(withLocationFields));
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

export {
    getTurfs,
    getNearbyTurfs,
    getTurfById,
    createTurf,
    getAllTurfsAdmin,
    approveTurf,
    getOwnerTurfs,
    deleteTurf,
    createTurfReview,
};
