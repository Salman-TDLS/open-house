const Listing = require('../models/listing')

async function index(req, res) {
    const listings = await Listing.find()
    res.render('listings/index.ejs', { listings })
}

function showNewForm(req, res) {
    res.render('listings/new.ejs')
}

async function create(req, res) {
    const listingData = {
        streetAddress: req.body.streetAddress,
        city: req.body.city,
        price: req.body.price,
        size: req.body.size,
    }

    const image = req.body.image
    if (typeof image === 'string' && image.trim() !== '') {
        listingData.image = image.trim()
    }

    await Listing.create(listingData)
    res.redirect('/listings')
}

async function show(req, res) {
    const listing = await Listing.findById(req.params.listingId)

    if (!listing) {
        return res.render('error.ejs', { message: 'Listing not found.' })
    }

    res.render('listings/show.ejs', { listing })
}

module.exports = { index, showNewForm, create, show }
