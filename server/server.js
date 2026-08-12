
const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5002;

// Middleware
app.use(cors({
    origin: true, // Allow any origin (for development testing across LAN)
    credentials: true
}));
app.use(express.json());
app.use(cookieParser());

// Basic Route
app.get('/', (req, res) => {
    res.send('Hospital Management System API is running...');
});

// Import Routes
// Import Routes
// Import Routes
app.use('/api/auth', require('./src/routes/auth.routes'));
app.use('/api/appointments', require('./src/routes/appointment.routes'));
app.use('/api/patients', require('./src/routes/patient.routes'));
// app.use('/api/doctors', require('./src/routes/doctor.routes'));
app.use('/api/admin', require('./src/routes/admin.routes'));
app.use('/api/emergency', require('./src/routes/emergency.routes'));

// Global Error Handler
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: 'Something went wrong!', error: err.message });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
