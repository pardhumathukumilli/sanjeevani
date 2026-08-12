
const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const prisma = new PrismaClient();

// In-memory OTP Store for prototype (Production should use Redis/DB)
const otpStore = {};


const generateToken = (id, role) => {
    return jwt.sign({ id, role }, process.env.JWT_SECRET, {
        expiresIn: '30d',
    });
};

exports.register = async (req, res) => {
    const { email, password, mobile, fullName, age, gender } = req.body;

    try {
        const userExists = await prisma.user.findUnique({ where: { email } });
        if (userExists) {
            return res.status(400).json({ message: 'User already exists' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        // Transaction to create User and PatientProfile
        const user = await prisma.$transaction(async (prisma) => {
            const newUser = await prisma.user.create({
                data: {
                    email,
                    password: hashedPassword,
                    mobile,
                    role: 'PATIENT', // Default registration is for Patients
                    patientProfile: {
                        create: {
                            fullName,
                            age: parseInt(age),
                            gender,
                        },
                    },
                },
            });
            return newUser;
        });

        const token = generateToken(user.id, user.role);

        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            maxAge: 30 * 24 * 60 * 60 * 1000,
        });

        res.status(201).json({
            id: user.id,
            email: user.email,
            role: user.role,
            message: 'Registration successful',
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};


exports.sendOTP = async (req, res) => {
    const { email } = req.body;
    try {
        const user = await prisma.user.findUnique({ where: { email } });
        if (!user) return res.status(404).json({ message: 'User not found' });

        // Generate 4-digit OTP
        const otp = Math.floor(1000 + Math.random() * 9000).toString();

        // Store in memory (expires in 5 mins)
        otpStore[email] = {
            code: otp,
            expires: Date.now() + 5 * 60000
        };

        console.log(`[OTP] Generated for ${email}: ${otp}`); // Log for dev/demo

        res.json({ message: 'OTP sent successfully', dev_note: 'Check server console or use ' + otp });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error sending OTP' });
    }
};


exports.login = async (req, res) => {
    const { email, password, role } = req.body; // Role usually optional in login, but can be enforced

    try {
        const user = await prisma.user.findUnique({
            where: { email },
            include: {
                patientProfile: true,
                doctorProfile: true,
                receptionistProfile: true,
                adminProfile: true,
            }
        });

        if (!user) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        // OTP Check for PATIENTS
        if (user.role === 'PATIENT') {
            const { otp } = req.body;

            if (!otp) {
                return res.status(200).json({ otpRequired: true, message: 'OTP Required' });
            }

            const storedOtp = otpStore[email];
            if (!storedOtp || storedOtp.code !== otp) {
                return res.status(400).json({ message: 'Invalid OTP' });
            }

            if (Date.now() > storedOtp.expires) {
                return res.status(400).json({ message: 'OTP Expired' });
            }

            // Clear OTP after success
            delete otpStore[email];
        }


        // Optional: Check if trying to login to correct portal if role provided
        // if (role && user.role !== role) { ... }

        const token = generateToken(user.id, user.role);

        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            maxAge: 30 * 24 * 60 * 60 * 1000,
        });

        // Determine profile name
        let name = 'User';
        if (user.role === 'PATIENT') name = user.patientProfile?.fullName;
        else if (user.role === 'DOCTOR') name = user.doctorProfile?.fullName;
        else if (user.role === 'RECEPTIONIST') name = user.receptionistProfile?.fullName;
        else if (user.role === 'ADMIN') name = user.adminProfile?.fullName;

        res.json({
            id: user.id,
            email: user.email,
            role: user.role,
            name,
            message: 'Login successful',
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.logout = (req, res) => {
    res.clearCookie('token');
    res.status(200).json({ message: 'Logged out successfully' });
};

exports.me = async (req, res) => {
    // Configured with middleware later
    try {
        const user = await prisma.user.findUnique({
            where: { id: req.user.id },
            include: {
                patientProfile: true,
                doctorProfile: true,
                receptionistProfile: true,
                adminProfile: true,
            }
        });
        if (!user) return res.status(404).json({ message: 'User not found' });

        // Determine profile name
        let name = 'User';
        if (user.role === 'PATIENT') name = user.patientProfile?.fullName;
        else if (user.role === 'DOCTOR') name = user.doctorProfile?.fullName;
        else if (user.role === 'RECEPTIONIST') name = user.receptionistProfile?.fullName;
        else if (user.role === 'ADMIN') name = user.adminProfile?.fullName;

        res.json({
            id: user.id,
            email: user.email,
            role: user.role,
            name,
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};
