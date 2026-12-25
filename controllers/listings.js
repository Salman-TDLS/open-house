const Listing = require('../models/listing')

async function index(req, res) {
    const listings = await Listing.find()
    res.render('listings/index.ejs', { listings })
}

function showNewForm(req, res) {
    res.render('listings/new.ejs')
}

async function create(req, res) {
    const listingData = readListingForm(req.body)
    listingData.owner = req.session.user._id

    await Listing.create(listingData)
    res.redirect('/listings')
}

async function show(req, res) {
    const listing = await Listing.findById(req.params.listingId)
        .populate('owner', 'username')
        .populate('questions.author', 'username')

    if (!listing) {
        return res.render('error.ejs', { message: 'Listing not found.' })
    }

    const user = req.session.user
    const isFavorite = Boolean(user) && listing.favoritedByUsers.includes(user._id)

    res.render('listings/show.ejs', { listing, isFavorite })
}

async function edit(req, res) {
    const listing = await Listing.findById(req.params.listingId)

    if (!listing) {
        return res.render('error.ejs', { message: 'Listing not found.' })
    }

    if (!isListingOwner(listing, req.session.user._id)) {
        return res.status(403).render('error.ejs', { message: 'Only the listing owner can edit it.' })
    }

    res.render('listings/edit.ejs', { listing })
}

async function update(req, res) {
    const listing = await Listing.findById(req.params.listingId)

    if (!listing) {
        return res.render('error.ejs', { message: 'Listing not found.' })
    }

    if (!isListingOwner(listing, req.session.user._id)) {
        return res.status(403).render('error.ejs', { message: 'Only the listing owner can edit it.' })
    }

    const listingData = readListingForm(req.body)
    listingData.image = listingData.image || '/images/property-placeholder.svg'

    await Listing.findByIdAndUpdate(listing._id, listingData, { runValidators: true })
    res.redirect(`/listings/${listing._id}`)
}

async function deleteListing(req, res) {
    const listing = await Listing.findById(req.params.listingId)

    if (!listing) {
        return res.render('error.ejs', { message: 'Listing not found.' })
    }

    if (!isListingOwner(listing, req.session.user._id)) {
        return res.status(403).render('error.ejs', { message: 'Only the listing owner can delete it.' })
    }

    await Listing.findByIdAndDelete(listing._id)
    res.redirect('/listings')
}

async function favorite(req, res) {
    const listing = await Listing.findByIdAndUpdate(req.params.listingId, {
        $addToSet: { favoritedByUsers: req.session.user._id },
    })

    if (!listing) {
        return res.status(404).render('error.ejs', { message: 'Listing not found.' })
    }

    res.redirect(`/listings/${listing._id}`)
}

async function unfavorite(req, res) {
    const listing = await Listing.findByIdAndUpdate(req.params.listingId, {
        $pull: { favoritedByUsers: req.session.user._id },
    })

    if (!listing) {
        return res.status(404).render('error.ejs', { message: 'Listing not found.' })
    }

    res.redirect(`/listings/${listing._id}`)
}

function isListingOwner(listing, userId) {
    return listing.owner && listing.owner.equals(userId)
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

module.exports = { index, showNewForm, create, show, edit, update, deleteListing, favorite, unfavorite }
