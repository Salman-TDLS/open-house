const mongoose = require('mongoose')

const listingSchema = new mongoose.Schema({
    streetAddress: {
        type: String,
        required: true,
    },
    city: {
        type: String,
        required: true,
    },
    price: {
        type: Number,
        required: true,
        min: 0,
    },
    size: {
        type: Number,
        required: true,
        min: 1,
    },
    image: {
        type: String,
        default: '/images/property-placeholder.svg',
    },
}, {timestamps: true})

const Listing = mongoose.model('Listing', listingSchema)

module.exports = Listing
