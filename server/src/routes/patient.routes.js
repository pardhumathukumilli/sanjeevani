const express = require('express');
const router = express.Router();
const patientController = require('../controllers/patient.controller');
const { protect, authorize } = require('../middleware/auth.middleware');

// All routes are protected and for Patients only
router.use(protect);
router.use(authorize('PATIENT'));

router.get('/profile', patientController.getPatientProfile);
router.put('/profile', patientController.updatePatientProfile);
router.put('/profile/password', patientController.updatePassword);

module.exports = router;
