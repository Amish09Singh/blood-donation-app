const mongoose = require('mongoose');

const requestSchema = new mongoose.Schema({
    hospitalId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    bloodGroup: { type: String, required: true },
    quantity: { type: Number, required: true },
    status: { type: String, enum: ['pending', 'fulfilled', 'cancelled'], default: 'pending' }
}, { timestamps: true });

module.exports = mongoose.model('Request', requestSchema);
