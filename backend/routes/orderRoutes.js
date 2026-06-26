const express = require('express');
const router = express.Router();
const { getOrders, createOrder, assignPhotoNumber } = require('../controllers/orderController');
const authMiddleware = require('../middleware/authMiddleware');

router.use(authMiddleware);
router.get('/', getOrders);
router.post('/', createOrder);
router.put('/:id/photo-number', assignPhotoNumber);

module.exports = router;
