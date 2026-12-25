const mongoose = require('mongoose')

const ObjectId = mongoose.Schema.Types.ObjectId

const questionSchema = new mongoose.Schema({
    text: {
        type: String,
        required: true,
    },
    author: {
        type: ObjectId,
        ref: 'User',
        required: true,
    },
}, { timestamps: true })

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
    owner: {
        type: ObjectId,
        ref: 'User',
        required: true,
    },
    favoritedByUsers: [{ type: ObjectId, ref: 'User' }],
    questions: [questionSchema],
}, {timestamps: true})

const Listing = mongoose.model('Listing', listingSchema)

module.exports = Listing
