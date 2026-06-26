const express = require('express');
const router = express.Router();
const { getPackages, createPackage } = require('../controllers/packageController');
const authMiddleware = require('../middleware/authMiddleware');

router.get('/', getPackages);
router.post('/', authMiddleware, createPackage);

module.exports = router;
