const express = require('express');
const router = express.Router();
const { getSchools, createSchool } = require('../controllers/schoolController');
const authMiddleware = require('../middleware/authMiddleware');

router.get('/', getSchools);
router.post('/', authMiddleware, createSchool);

module.exports = router;
