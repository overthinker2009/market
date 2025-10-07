require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');


const authRoutes = require('./routes/Auth');
const productRoutes = require('./routes/products');
const adminRoutes = require('./routes/admin');
const cartRoutes = require('./routes/cart');
const orderRoutes = require('./routes/orders');
const adressRoutes = require('./routes/Adress')


const app = express();
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));


app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api', adressRoutes)

const PORT = process.env.PORT || 5000;


mongoose
    .connect(process.env.MONGODB_URI)
    .then(() => {
        app.listen(PORT, () => console.log('Server running on port', PORT));
    })
    .catch((err) => console.error('DB connection error', err));