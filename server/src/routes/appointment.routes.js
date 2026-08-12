
const express = require('express');
const router = express.Router();
const appointmentController = require('../controllers/appointment.controller');
const { protect, authorize } = require('../middleware/auth.middleware');

// All routes are protected
router.use(protect);

router.post('/', authorize('PATIENT'), appointmentController.createAppointment);
router.get('/doctor', authorize('DOCTOR'), appointmentController.getDoctorAppointments);
router.get('/patient', authorize('PATIENT'), appointmentController.getPatientAppointments);
router.put('/:id/status', authorize('DOCTOR', 'RECEPTIONIST'), appointmentController.updateStatus);

module.exports = router;
