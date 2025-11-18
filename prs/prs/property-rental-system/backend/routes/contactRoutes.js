const express = require('express');
const router = express.Router();
const { submitContactForm } = require('../controllers/contactController');
const { getAllContacts } = require('../controllers/contactController');

// Admin: Get all contact messages
router.get('/all', getAllContacts);

router.post('/', submitContactForm);

module.exports = router;
