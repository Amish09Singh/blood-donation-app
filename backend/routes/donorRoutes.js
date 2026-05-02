const express = require('express');
const { getCamps, bookCamp, getMyBookings } = require('../controllers/donorController');
const { protect, donorOnly } = require('../middleware/authMiddleware');
const router = express.Router();

router.get('/camps', protect, getCamps);
router.post('/bookings', protect, donorOnly, bookCamp);
router.get('/bookings/my', protect, donorOnly, getMyBookings);

module.exports = router;
