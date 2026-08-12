const express = require('express');
const router = express.Router();
const emergencyController = require('../controllers/emergency.controller');
const { protect, authorize } = require('../middleware/auth.middleware');

// Apply protect middleware to all emergency routes
router.use(protect);

// SOS Alerts
router.get('/sos', emergencyController.getSOSAlerts);
router.post('/sos', emergencyController.triggerSOS);
router.put('/sos/:id/resolve', authorize('DOCTOR', 'RECEPTIONIST', 'ADMIN'), emergencyController.resolveSOS);

// Ambulances
router.get('/ambulances', emergencyController.getAmbulances);
router.post('/ambulance/book', emergencyController.bookAmbulance);
router.get('/ambulance/booking/:patientId', emergencyController.getAmbulanceBooking);
router.put('/ambulance/booking/:id/status', emergencyController.updateBookingStatus);

// ICU Beds
router.get('/icu-beds', emergencyController.getIcuBeds);
router.put('/icu-beds/:id', authorize('RECEPTIONIST', 'ADMIN'), emergencyController.updateIcuBeds);

// Disaster Alerts
router.get('/disaster-alerts', emergencyController.getDisasterAlerts);
router.post('/disaster-alerts', authorize('ADMIN', 'DOCTOR'), emergencyController.createDisasterAlert);
router.put('/disaster-alerts/:id/deactivate', authorize('ADMIN', 'DOCTOR'), emergencyController.deactivateDisasterAlert);

// Medication Reminders
router.get('/medications/:patientId', emergencyController.getMedications);
router.put('/medications/:id/take', emergencyController.toggleMedication);

module.exports = router;
