const express = require('express');
const router = express.Router();
const uploadMiddleware = require('../middleware/uploadMiddleware');
const { uploadPhoto, getPhotos } = require('../controllers/photoController');
const authMiddleware = require('../middleware/authMiddleware');

router.get('/', authMiddleware, getPhotos);
router.post('/', authMiddleware, uploadMiddleware.array('photos', 20), uploadPhoto);

module.exports = router;
