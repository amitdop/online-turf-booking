import mongoose from 'mongoose';

// Removed fixed slot schema

const reviewSchema = mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: 'User',
        },
        name: { type: String, required: true },
        rating: { type: Number, required: true },
        comment: { type: String, required: true },
    },
    {
        timestamps: true,
    }
);

const turfSchema = mongoose.Schema(
    {
        owner: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: 'User',
        },
        name: {
            type: String,
            required: true,
        },
        description: {
            type: String,
            required: true,
        },
        location: {
            type: mongoose.Schema.Types.Mixed,
            validate: {
                validator: (location) =>
                    !location ||
                    (location.type === 'Point' &&
                        Array.isArray(location.coordinates) &&
                        location.coordinates.length === 2 &&
                        location.coordinates.every(Number.isFinite)) ||
                    (typeof location.address === 'string' && typeof location.city === 'string'),
                message: 'Location must be a GeoJSON point or a legacy address/city object',
            },
        },
        address: { type: String },
        city: { type: String },
        sports: [
            {
                type: String,
                required: true,
            },
        ],
        images: [
            {
                type: String,
                required: true,
            },
        ],
        facilities: [
            {
                type: String,
            },
        ],
        reviews: [reviewSchema],
        operatingHours: {
            start: { type: String, default: '06:00' },
            end: { type: String, default: '23:00' }
        },
        pricing: {
            perHour: { type: Number, required: true },
            twoHours: { type: Number },
            threeHours: { type: Number }
        },
        rating: {
            type: Number,
            default: 0,
        },
        numReviews: {
            type: Number,
            default: 0,
        },
        isApproved: {
            type: Boolean,
            default: false,
        },
    },
    {
        timestamps: true,
    }
);

turfSchema.index(
    { location: '2dsphere' },
    { partialFilterExpression: { 'location.type': 'Point' } }
);

const Turf = mongoose.model('Turf', turfSchema);

export default Turf;
