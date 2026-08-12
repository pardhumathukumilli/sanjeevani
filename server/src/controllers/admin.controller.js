const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

// @desc    Create a new user (Doctor, Receptionist, Admin)
// @route   POST /api/admin/users
// @access  Private/Admin
exports.createUser = async (req, res) => {
    const { name, email, password, role } = req.body;

    try {
        const userExists = await prisma.user.findUnique({ where: { email } });
        if (userExists) {
            return res.status(400).json({ message: 'User already exists' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        // Transaction to create User and Profile
        const user = await prisma.$transaction(async (prisma) => {
            const newUser = await prisma.user.create({
                data: {
                    email,
                    password: hashedPassword,
                    role: role,
                    // Create associated profile based on role
                    ...(role === 'DOCTOR' && {
                        doctorProfile: {
                            create: {
                                fullName: name,
                                specialization: 'General', // Default, can be updated later
                                qualification: 'MBBS',
                                department: 'General'
                            }
                        }
                    }),
                    ...(role === 'RECEPTIONIST' && {
                        receptionistProfile: {
                            create: {
                                fullName: name
                            }
                        }
                    }),
                    ...(role === 'ADMIN' && {
                        adminProfile: {
                            create: {
                                fullName: name
                            }
                        }
                    })
                },
            });
            return newUser;
        });

        res.status(201).json({
            id: user.id,
            email: user.email,
            role: user.role,
            message: 'User created successfully',
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Get all users
// @route   GET /api/admin/users
// @access  Private/Admin
exports.getAllUsers = async (req, res) => {
    try {
        const users = await prisma.user.findMany({
            include: {
                doctorProfile: true,
                receptionistProfile: true,
                adminProfile: true,
                patientProfile: true
            }
        });

        // Format for frontend
        const formattedUsers = users.map(user => {
            let name = 'Unknown';
            if (user.role === 'DOCTOR') name = user.doctorProfile?.fullName;
            else if (user.role === 'RECEPTIONIST') name = user.receptionistProfile?.fullName;
            else if (user.role === 'ADMIN') name = user.adminProfile?.fullName;
            else if (user.role === 'PATIENT') name = user.patientProfile?.fullName;

            return {
                id: user.id,
                email: user.email,
                role: user.role,
                name: name,
                status: 'Active' // Mock status for now
            };
        });

        res.json(formattedUsers);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Delete user
// @route   DELETE /api/admin/users/:id
// @access  Private/Admin
exports.deleteUser = async (req, res) => {
    try {
        await prisma.user.delete({ where: { id: parseInt(req.params.id) } });
        res.json({ message: 'User deleted' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};
