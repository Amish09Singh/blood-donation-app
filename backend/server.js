const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');

// Routes
const authRoutes = require('./routes/authRoutes');
const donorRoutes = require('./routes/donorRoutes');
const hospitalRoutes = require('./routes/hospitalRoutes');

dotenv.config();

// Connect to Database
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

// Main Routes
app.use('/api/auth', authRoutes);
app.use('/api/donor', donorRoutes); // Note: donorRoutes include /camps, /bookings etc
app.use('/api/hospital', hospitalRoutes);

// Shared route for getting camps (accessible by both or guests if needed, but per requirements we protect them)
app.get('/api/camps', donorRoutes); // Reusing donorRoutes for camp fetching

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});
