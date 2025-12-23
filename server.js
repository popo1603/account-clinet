const express = require('express');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = 8080;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

// Routes for user pages
app.get('/user/login', (req, res) => {
    res.sendFile(path.join(__dirname, 'user', 'login.html'));
});

app.get('/user/register', (req, res) => {
    res.sendFile(path.join(__dirname, 'user', 'register.html'));
});

app.get('/user/profile', (req, res) => {
    res.sendFile(path.join(__dirname, 'user', 'profile.html'));
});

app.get('/user/forgot-password', (req, res) => {
    res.sendFile(path.join(__dirname, 'user', 'forgot-password.html'));
});

app.get('/user/otp-password', (req, res) => {
    res.sendFile(path.join(__dirname, 'user', 'otp-password.html'));
});

app.get('/user/reset-password', (req, res) => {
    res.sendFile(path.join(__dirname, 'user', 'reset-password.html'));
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Account Client Server running at http://localhost:${PORT}`);
    console.log(`📝 Login: http://localhost:${PORT}/user/login`);
    console.log(`📝 Register: http://localhost:${PORT}/user/register`);
    console.log(`👤 Profile: http://localhost:${PORT}/user/profile`);
});