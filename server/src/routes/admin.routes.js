const express = require('express');
const router = express.Router();
const { createUser, getAllUsers, deleteUser } = require('../controllers/admin.controller');
const { protect, authorize } = require('../middleware/auth.middleware');

// All routes are protected and restricted to Admin
router.use(protect);
router.use(authorize('ADMIN'));

router.post('/users', createUser);
router.get('/users', getAllUsers);
router.delete('/users/:id', deleteUser);

module.exports = router;
