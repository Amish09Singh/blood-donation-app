const express = require('express');
const { 
    createCamp, 
    updateCamp, 
    deleteCamp, 
    getCampDonors, 
    updateBookingStatus, 
    createRequest 
} = require('../controllers/hospitalController');
const { protect, hospitalOnly } = require('../middleware/authMiddleware');
const router = express.Router();

router.post('/camps', protect, hospitalOnly, createCamp);
router.put('/camps/:id', protect, hospitalOnly, updateCamp);
router.delete('/camps/:id', protect, hospitalOnly, deleteCamp);
router.get('/camps/:id/donors', protect, hospitalOnly, getCampDonors);
router.put('/bookings/:id', protect, hospitalOnly, updateBookingStatus);
router.post('/requests', protect, hospitalOnly, createRequest);

module.exports = router;
