const Camp = require('../models/Camp');
const Booking = require('../models/Booking');
const User = require('../models/User');

// @desc    Get all camps
// @route   GET /api/camps
const getCamps = async (req, res) => {
    try {
        const { location, date } = req.query;
        let query = {};
        if (location) query.location = { $regex: location, $options: 'i' };
        if (date) query.date = { $gte: new Date(date) };

        const camps = await Camp.find(query).populate('organizer', 'name location');
        res.json(camps);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Register for a camp
// @route   POST /api/bookings
const bookCamp = async (req, res) => {
    const { campId } = req.body;
    const donorId = req.user._id;

    try {
        const user = await User.findById(donorId);
        
        // Check if donor is 18+
        if (user.dateOfBirth) {
            const dob = new Date(user.dateOfBirth);
            const today = new Date();
            let age = today.getFullYear() - dob.getFullYear();
            const m = today.getMonth() - dob.getMonth();
            if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) {
                age--;
            }
            if (age < 18) {
                return res.status(400).json({ message: 'You must be 18 years or older to donate blood.' });
            }
        }

        // Check for 90 days gap
        if (user.lastDonationDate) {
            const lastDonation = new Date(user.lastDonationDate);
            const today = new Date();
            const daysSinceLastDonation = (today - lastDonation) / (1000 * 60 * 60 * 24);
            if (daysSinceLastDonation < 90) {
                return res.status(400).json({ message: `Minimum 90 days gap required. Only ${Math.floor(daysSinceLastDonation)} days passed.` });
            }
        }

        const camp = await Camp.findById(campId);
        if (!camp) return res.status(404).json({ message: 'Camp not found' });

        if (camp.currentDonors >= camp.maxDonors) {
            return res.status(400).json({ message: 'Camp is full' });
        }

        const existingBooking = await Booking.findOne({ donorId, campId });
        if (existingBooking) {
            return res.status(400).json({ message: 'You have already registered for this camp' });
        }

        const booking = await Booking.create({ donorId, campId });
        res.status(201).json(booking);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get donor bookings
// @route   GET /api/bookings/my
const getMyBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({ donorId: req.user._id }).populate('campId');
        res.json(bookings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getCamps, bookCamp, getMyBookings };
