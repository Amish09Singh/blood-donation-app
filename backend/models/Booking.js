const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
    donorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    campId: { type: mongoose.Schema.Types.ObjectId, ref: 'Camp', required: true },
    status: { type: String, enum: ['pending', 'approved', 'rejected', 'donated'], default: 'pending' },
    bookingDate: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('Booking', bookingSchema);
