const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');
const prisma = new PrismaClient();

// Get Patient Profile
exports.getPatientProfile = async (req, res) => {
    try {
        const userId = req.user.id;
        const patient = await prisma.patientProfile.findUnique({
            where: { userId: userId },
            include: { user: { select: { email: true, mobile: true } } }
        });

        if (!patient) {
            return res.status(404).json({ message: 'Patient profile not found' });
        }

        // Merge User data
        const profileData = {
            ...patient,
            email: patient.user.email,
            mobile: patient.user.mobile
        };

        res.json(profileData);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

// Update Patient Profile
exports.updatePatientProfile = async (req, res) => {
    try {
        const userId = req.user.id;
        const { fullName, age, gender, address, photo, aadhaar, mobile } = req.body;

        // Update PatientProfile
        const updatedProfile = await prisma.patientProfile.update({
            where: { userId: userId },
            data: {
                fullName,
                age: parseInt(age),
                gender,
                address,
                photo,
                aadhaar
            }
        });

        // Update User mobile if changed
        if (mobile) {
            await prisma.user.update({
                where: { id: userId },
                data: { mobile }
            });
        }

        res.json({ message: 'Profile updated successfully', profile: updatedProfile });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Failed to update profile' });
    }
};

// Update Password
exports.updatePassword = async (req, res) => {
    try {
        const userId = req.user.id;
        const { currentPassword, newPassword } = req.body;

        const user = await prisma.user.findUnique({ where: { id: userId } });

        if (!user) return res.status(404).json({ message: 'User not found' });

        const isMatch = await bcrypt.compare(currentPassword, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Incorrect current password' });
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);

        await prisma.user.update({
            where: { id: userId },
            data: { password: hashedPassword }
        });

        res.json({ message: 'Password updated successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};
