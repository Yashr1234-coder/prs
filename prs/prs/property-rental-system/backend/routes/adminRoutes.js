const express = require('express');
const { protect, adminOnly } = require('../middleware/auth');
const {
  approveProperty,
  getUserCount,
  getPropertyCount,
  deleteProperty,
  getAllUsers,
  getAllProperties
} = require('../controllers/adminController');

const router = express.Router();

// Get all users
router.get('/users', protect, adminOnly, getAllUsers);

// Approve property by ID
router.put('/approve/:id', protect, adminOnly, approveProperty);

// Count endpoints
router.get('/users/count', protect, adminOnly, getUserCount);
router.get('/properties/count', protect, adminOnly, getPropertyCount);

// Delete property by ID
router.delete('/properties/:id', protect, adminOnly, deleteProperty);

// Get all properties with owner name & email
router.get('/properties', protect, adminOnly, getAllProperties);

module.exports = router;
