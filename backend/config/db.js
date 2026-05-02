const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const uri = process.env.MONGODB_URI;
        
        if (!uri || uri === 'your_mongodb_atlas_uri_here') {
            console.error('\n' + '!'.repeat(50));
            console.error('ERROR: MONGODB_URI is not configured!');
            console.error('Please update the .env file with your MongoDB Atlas URI');
            console.error('or use a local URI: mongodb://127.0.0.1:27017/blood_donation');
            console.error('!'.repeat(50) + '\n');
            process.exit(1);
        }

        const conn = await mongoose.connect(uri);
        console.log(`\n\x1b[32m✔\x1b[0m MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`\n\x1b[31m✘\x1b[0m Database Connection Error: ${error.message}`);
        process.exit(1);
    }
};

module.exports = connectDB;
