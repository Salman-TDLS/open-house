const Listing = require('../models/listing')

async function index(req, res) {
    const listings = await Listing.find()
    res.render('listings/index.ejs', { listings })
}

function showNewForm(req, res) {
    res.render('listings/new.ejs')
}

async function create(req, res) {
    await Listing.create(readListingForm(req.body))
    res.redirect('/listings')
}

async function show(req, res) {
    const listing = await Listing.findById(req.params.listingId)

    if (!listing) {
        return res.render('error.ejs', { message: 'Listing not found.' })
    }

    res.render('listings/show.ejs', { listing })
}

async function edit(req, res) {
    const listing = await Listing.findById(req.params.listingId)

    if (!listing) {
        return res.render('error.ejs', { message: 'Listing not found.' })
    }

    res.render('listings/edit.ejs', { listing })
}

async function update(req, res) {
    const listingData = readListingForm(req.body)
    listingData.image = listingData.image || '/images/property-placeholder.svg'

    const listing = await Listing.findByIdAndUpdate(req.params.listingId, listingData, {
        runValidators: true,
    })

    if (!listing) {
        return res.render('error.ejs', { message: 'Listing not found.' })
    }

    res.redirect(`/listings/${listing._id}`)
}

async function deleteListing(req, res) {
    const listing = await Listing.findByIdAndDelete(req.params.listingId)

    if (!listing) {
        return res.render('error.ejs', { message: 'Listing not found.' })
    }

    res.redirect('/listings')
}

function readListingForm(form) {
    const image = typeof form.image === 'string' ? form.image.trim() : ''

    return {
        streetAddress: form.streetAddress,
        city: form.city,
        price: form.price,
        size: form.size,
        image: image || undefined,
    }
}

module.exports = { index, showNewForm, create, show, edit, update, deleteListing }
