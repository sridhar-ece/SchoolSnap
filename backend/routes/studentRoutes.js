const express = require('express');
const router = express.Router();
const { getStudents, createStudent } = require('../controllers/studentController');
const authMiddleware = require('../middleware/authMiddleware');

router.get('/', authMiddleware, getStudents);
router.post('/', createStudent);

module.exports = router;
