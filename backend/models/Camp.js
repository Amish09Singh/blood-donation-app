const mongoose = require('mongoose');

const campSchema = new mongoose.Schema({
    title: { type: String, required: true },
    location: { type: String, required: true },
    date: { type: Date, required: true },
    organizer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    requiredBloodGroups: [{ type: String }],
    maxDonors: { type: Number, required: true },
    currentDonors: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Camp', campSchema);
