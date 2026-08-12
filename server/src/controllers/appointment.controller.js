
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// Create Appointment
exports.createAppointment = async (req, res) => {
    try {
        console.log("Create Appointment Payload:", req.body); // DEBUG
        const { date, time, visitType, type, doctorId, reasonForVisit, reason, department, tokenNumber, token } = req.body;
        const userId = req.user.id;
        console.log("User ID:", userId); // DEBUG

        // Finds patient profile
        const patientProfile = await prisma.patientProfile.findUnique({
            where: { userId: userId }
        });

        if (!patientProfile) {
            console.error("Patient Profile NOT FOUND for User:", userId); // DEBUG
            return res.status(404).json({ message: "Patient profile not found. Please complete profile first." });
        }

        // Combine date and time
        let appointmentDate;
        try {
            if (time) {
                appointmentDate = new Date(`${date} ${time}`);
            } else {
                appointmentDate = new Date(`${date}T09:00:00`);
            }
            console.log("Parsed Appointment Date:", appointmentDate); // DEBUG

            if (isNaN(appointmentDate.getTime())) {
                throw new Error("Invalid Date Format");
            }
        } catch (e) {
            console.error("Date Parsing Error:", e);
            return res.status(400).json({ message: "Invalid Date/Time format" });
        }

        const finalType = visitType || type || 'NORMAL';
        const finalReason = reasonForVisit || reason || '';
        const finalToken = tokenNumber || token;

        console.log("Final Data to DB:", { // DEBUG
            date: appointmentDate,
            type: finalType.toUpperCase(),
            reason: finalReason,
            patientId: patientProfile.id,
            doctorId: doctorId,
            tokenNumber: finalToken
        });

        const appointment = await prisma.appointment.create({
            data: {
                date: appointmentDate,
                type: finalType.toUpperCase(),
                reason: finalReason,
                status: 'PENDING',
                patient: { connect: { id: patientProfile.id } },
                doctor: doctorId ? { connect: { id: parseInt(doctorId) } } : undefined,
                tokenNumber: finalToken ? parseInt(finalToken) : null
            }
        });

        console.log("Appointment Created Details:", appointment); // DEBUG
        res.status(201).json(appointment);
    } catch (error) {
        console.error("Create Appointment Error:", error);
        res.status(500).json({ message: "Failed to book appointment", error: error.message });
    }
};

// Get Appointments for Doctor
exports.getDoctorAppointments = async (req, res) => {
    try {
        const userId = req.user.id;

        const doctorProfile = await prisma.doctorProfile.findUnique({
            where: { userId: userId }
        });

        if (!doctorProfile) {
            return res.status(403).json({ message: "Not authorized as Doctor" });
        }

        const appointments = await prisma.appointment.findMany({
            where: {
                doctorId: doctorProfile.id,
                // Optionally filter by today or recent
                // date: { gte: new Date() } 
            },
            include: {
                patient: true // Include patient details
            },
            orderBy: {
                date: 'asc'
            }
        });

        res.json(appointments);
    } catch (error) {
        console.error("Get Doctor Appointments Error:", error);
        res.status(500).json({ message: "Failed to fetch appointments" });
    }
};

// Get Patient Appointments
exports.getPatientAppointments = async (req, res) => {
    try {
        const userId = req.user.id;
        const patientProfile = await prisma.patientProfile.findUnique({ where: { userId } });

        if (!patientProfile) return res.status(404).json({ message: "Profile not found" });

        const appointments = await prisma.appointment.findMany({
            where: { patientId: patientProfile.id },
            include: { doctor: true },
            orderBy: { date: 'desc' }
        });
        res.json(appointments);
    } catch (error) {
        res.status(500).json({ message: "Failed to fetch history" });
    }
};

// Update Appointment Status
exports.updateStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body; // PENDING, COMPLETED, CANCELLED, SKIPPED, IN_PROGRESS

        const appointment = await prisma.appointment.update({
            where: { id: parseInt(id) },
            data: { status }
        });

        res.json(appointment);
    } catch (error) {
        console.error("Update Status Error:", error);
        res.status(500).json({ message: "Failed to update status" });
    }
};
