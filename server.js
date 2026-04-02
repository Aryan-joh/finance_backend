require('dotenv').config();

const express = require('express');
const connectDB = require('./config/db');

const app = express();

// connect database
connectDB();

// middleware
app.use(express.json());

// routes
const authRoutes = require('./routes/authRoutes');
const transactionRoutes = require('./routes/transactionRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');

app.use('/api/auth', authRoutes);
app.use('/api/transactions', transactionRoutes);
app.use('/api/dashboard', dashboardRoutes);

// test route
app.get('/', (req, res) => {
    res.send("API is Live...");
});

// port
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});