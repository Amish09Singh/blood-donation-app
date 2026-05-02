const Camp = require('../models/Camp');
const Booking = require('../models/Booking');
const Request = require('../models/Request');
const User = require('../models/User');

// @desc    Create a camp
// @route   POST /api/camps
const createCamp = async (req, res) => {
    const { title, location, date, requiredBloodGroups, maxDonors } = req.body;
    try {
        const camp = await Camp.create({
            title,
            location,
            date,
            organizer: req.user._id,
            requiredBloodGroups,
            maxDonors
        });
        res.status(201).json(camp);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update a camp
// @route   PUT /api/camps/:id
const updateCamp = async (req, res) => {
    try {
        const camp = await Camp.findById(req.params.id);
        if (camp.organizer.toString() !== req.user._id.toString()) {
            return res.status(401).json({ message: 'User not authorized' });
        }
        const updatedCamp = await Camp.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(updatedCamp);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete a camp
// @route   DELETE /api/camps/:id
const deleteCamp = async (req, res) => {
    try {
        const camp = await Camp.findById(req.params.id);
        if (camp.organizer.toString() !== req.user._id.toString()) {
            return res.status(401).json({ message: 'User not authorized' });
        }
        await camp.deleteOne();
        res.json({ message: 'Camp removed' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get donors for a camp
// @route   GET /api/camps/:id/donors
const getCampDonors = async (req, res) => {
    try {
        const bookings = await Booking.find({ campId: req.params.id }).populate('donorId', 'name email bloodGroup lastDonationDate');
        res.json(bookings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update booking status (Approve/Reject/Donated)
// @route   PUT /api/bookings/:id
const updateBookingStatus = async (req, res) => {
    const { status } = req.body;
    try {
        const booking = await Booking.findById(req.params.id);
        if (!booking) return res.status(404).json({ message: 'Booking not found' });

        const camp = await Camp.findById(booking.campId);

        if (status === 'donated' && booking.status !== 'donated') {
            // Update last donation date for donor
            await User.findByIdAndUpdate(booking.donorId, { lastDonationDate: new Date() });
            // Increment current donors count in camp
            await Camp.findByIdAndUpdate(booking.campId, { $inc: { currentDonors: 1 } });
        }

        booking.status = status;
        await booking.save();
        res.json(booking);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create blood request
// @route   POST /api/requests
const createRequest = async (req, res) => {
    const { bloodGroup, quantity } = req.body;
    try {
        const request = await Request.create({
            hospitalId: req.user._id,
            bloodGroup,
            quantity
        });
        res.status(201).json(request);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { createCamp, updateCamp, deleteCamp, getCampDonors, updateBookingStatus, createRequest };
