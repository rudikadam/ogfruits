const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
    .then(() => console.log('MongoDB Connected'))
    .catch(err => {
        console.error('MongoDB Connection Error:', err);
        console.log('Please check your MONGO_URI in .env file, especially the <db_password>');
    });

// Routes
const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/products');
const noteRoutes = require('./routes/notes');
const contactRoutes = require('./routes/contact');

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/notes', noteRoutes);
app.use('/api/contact', contactRoutes);

// Base route
app.get('/', (req, res) => {
    res.send('Fruits Backend API is running');
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
