const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// SOS Alerts
exports.getSOSAlerts = async (req, res) => {
    try {
        const alerts = await prisma.sOSAlert.findMany({
            where: { status: 'ACTIVE' },
            orderBy: { createdAt: 'desc' }
        });
        res.json(alerts);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Failed to fetch SOS alerts' });
    }
};

exports.triggerSOS = async (req, res) => {
    try {
        const { patientId, patientName, lat, lng, heartRate, movement, aiCondition } = req.body;

        const alert = await prisma.sOSAlert.create({
            data: {
                patientId: parseInt(patientId),
                patientName,
                lat: parseFloat(lat),
                lng: parseFloat(lng),
                heartRate: parseInt(heartRate),
                movement,
                aiCondition,
                status: 'ACTIVE'
            }
        });

        // Automatically assign nearest available ambulance
        const availableAmbulance = await prisma.ambulance.findFirst({
            where: { status: 'AVAILABLE' }
        });

        if (availableAmbulance) {
            // Update ambulance status to BUSY
            await prisma.ambulance.update({
                where: { id: availableAmbulance.id },
                data: { status: 'ASSIGNED' }
            });

            // Create an ambulance booking automatically
            await prisma.ambulanceBooking.create({
                data: {
                    patientId: parseInt(patientId),
                    patientName,
                    pickupAddress: `Emergency SOS Location (${lat.toFixed(4)}, ${lng.toFixed(4)})`,
                    lat: parseFloat(lat),
                    lng: parseFloat(lng),
                    status: 'DISPATCHED',
                    ambulanceId: availableAmbulance.id,
                    eta: 5 // 5 minutes ETA
                }
            });
        }

        res.status(201).json({ message: 'SOS Triggered successfully', alert, ambulanceAssigned: !!availableAmbulance });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Failed to trigger SOS' });
    }
};

exports.resolveSOS = async (req, res) => {
    try {
        const { id } = req.params;
        const alert = await prisma.sOSAlert.update({
            where: { id: parseInt(id) },
            data: { status: 'RESOLVED' }
        });
        res.json({ message: 'SOS Alert resolved', alert });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Failed to resolve SOS' });
    }
};

// Ambulances
exports.getAmbulances = async (req, res) => {
    try {
        const ambulances = await prisma.ambulance.findMany();
        res.json(ambulances);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Failed to fetch ambulances' });
    }
};

exports.bookAmbulance = async (req, res) => {
    try {
        const { patientId, patientName, pickupAddress, lat, lng } = req.body;

        // Find available ambulance
        const availableAmbulance = await prisma.ambulance.findFirst({
            where: { status: 'AVAILABLE' }
        });

        const status = availableAmbulance ? 'DISPATCHED' : 'REQUESTED';
        const ambulanceId = availableAmbulance ? availableAmbulance.id : null;
        const eta = availableAmbulance ? Math.floor(Math.random() * 8) + 3 : null; // 3-10 minutes

        if (availableAmbulance) {
            await prisma.ambulance.update({
                where: { id: availableAmbulance.id },
                data: { status: 'ASSIGNED' }
            });
        }

        const booking = await prisma.ambulanceBooking.create({
            data: {
                patientId: parseInt(patientId),
                patientName,
                pickupAddress,
                lat: parseFloat(lat),
                lng: parseFloat(lng),
                status,
                ambulanceId,
                eta
            },
            include: { ambulance: true }
        });

        res.status(201).json({ message: 'Ambulance requested', booking });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Failed to book ambulance' });
    }
};

exports.getAmbulanceBooking = async (req, res) => {
    try {
        const { patientId } = req.params;
        const booking = await prisma.ambulanceBooking.findFirst({
            where: {
                patientId: parseInt(patientId),
                status: { in: ['REQUESTED', 'DISPATCHED', 'EN_ROUTE'] }
            },
            include: { ambulance: true },
            orderBy: { createdAt: 'desc' }
        });
        res.json(booking);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Failed to fetch ambulance tracking details' });
    }
};

exports.updateBookingStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body; // REQUESTED, DISPATCHED, EN_ROUTE, COMPLETED

        const booking = await prisma.ambulanceBooking.update({
            where: { id: parseInt(id) },
            data: { status }
        });

        // If completed, free up the ambulance
        if (status === 'COMPLETED' && booking.ambulanceId) {
            await prisma.ambulance.update({
                where: { id: booking.ambulanceId },
                data: { status: 'AVAILABLE' }
            });
        }

        res.json({ message: 'Booking status updated', booking });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Failed to update booking status' });
    }
};

// ICU Beds
exports.getIcuBeds = async (req, res) => {
    try {
        const beds = await prisma.icuBedStatus.findMany();
        res.json(beds);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Failed to fetch ICU beds status' });
    }
};

exports.updateIcuBeds = async (req, res) => {
    try {
        const { id } = req.params;
        const { occupiedBeds, totalBeds } = req.body;

        const updateData = {};
        if (occupiedBeds !== undefined) updateData.occupiedBeds = parseInt(occupiedBeds);
        if (totalBeds !== undefined) updateData.totalBeds = parseInt(totalBeds);

        const bedStatus = await prisma.icuBedStatus.update({
            where: { id: parseInt(id) },
            data: updateData
        });

        res.json({ message: 'ICU Beds updated successfully', bedStatus });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Failed to update ICU beds' });
    }
};

// Disaster Alerts
exports.getDisasterAlerts = async (req, res) => {
    try {
        const alerts = await prisma.disasterAlert.findMany({
            where: { isActive: true },
            orderBy: { createdAt: 'desc' }
        });
        res.json(alerts);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Failed to fetch disaster alerts' });
    }
};

exports.createDisasterAlert = async (req, res) => {
    try {
        const { title, description, severity, affectedAreas, evacuationRoute } = req.body;

        const alert = await prisma.disasterAlert.create({
            data: {
                title,
                description,
                severity,
                affectedAreas,
                evacuationRoute,
                isActive: true
            }
        });

        res.status(201).json({ message: 'Disaster Alert created successfully', alert });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Failed to create disaster alert' });
    }
};

exports.deactivateDisasterAlert = async (req, res) => {
    try {
        const { id } = req.params;
        const alert = await prisma.disasterAlert.update({
            where: { id: parseInt(id) },
            data: { isActive: false }
        });
        res.json({ message: 'Disaster Alert deactivated', alert });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Failed to deactivate disaster alert' });
    }
};

// Medication Reminders
exports.getMedications = async (req, res) => {
    try {
        const { patientId } = req.params;
        const reminders = await prisma.medicationReminder.findMany({
            where: { patientId: parseInt(patientId) }
        });
        res.json(reminders);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Failed to fetch medication reminders' });
    }
};

exports.toggleMedication = async (req, res) => {
    try {
        const { id } = req.params;
        const { taken } = req.body;

        const reminder = await prisma.medicationReminder.update({
            where: { id: parseInt(id) },
            data: { taken }
        });

        res.json({ message: 'Medication updated', reminder });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Failed to update medication status' });
    }
};
