const Listing = require('../models/listing')

async function create(req, res) {
    const listing = await Listing.findById(req.params.listingId).populate('owner', '_id')

    if (!listing) {
        return res.status(404).render('error.ejs', { message: 'Listing not found.' })
    }

    if (!listing.owner) {
        return res.status(400).render('error.ejs', { message: 'This listing needs an owner before you can post a question.' })
    }

    const text = req.body?.text
    if (typeof text !== 'string' || text.trim() === '') {
        return res.status(400).render('error.ejs', { message: 'Enter a question before posting.' })
    }

    listing.questions.push({ text: text.trim(), author: req.session.user._id })
    await listing.save()
    res.redirect(`/listings/${listing._id}`)
}

module.exports = { create }
