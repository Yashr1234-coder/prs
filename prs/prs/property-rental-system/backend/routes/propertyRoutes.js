const express = require('express');
const router = express.Router();
const propertyController = require('../controllers/propertyController');

// ✅ Fix: Import the upload middleware
const upload = require('../middleware/uploadMiddleware');

// In backend/routes/propertyRoutes.js
router.get('/', propertyController.getAllProperties);  // ✅ GET /api/properties

// 🟢 POST route with image upload
router.post('/', upload.single('image'), propertyController.createProperty);

module.exports = router;
