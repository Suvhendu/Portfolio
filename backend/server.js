const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const morgan = require('morgan');
const path = require('path');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files from the public directory with error handling
app.use('/images', (req, res, next) => {
    const decodedUrl = decodeURIComponent(req.url);
    console.log('Requesting image:', decodedUrl);
    const imagePath = path.join(__dirname, '../public/images', decodedUrl);
    console.log('Full image path:', imagePath);
    
    // Check if file exists
    if (!require('fs').existsSync(imagePath)) {
        console.log('Image not found:', imagePath);
        return res.status(404).send('Image not found');
    }
    next();
}, express.static(path.join(__dirname, '../public/images')));

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/portfolio', {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log('MongoDB Connected'))
.catch(err => console.log('MongoDB Connection Error:', err));

// Routes
app.get('/api/test', (req, res) => {
    res.json({ message: 'Backend is working!' });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: 'Something went wrong!' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
}); 