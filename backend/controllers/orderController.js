const Order = require('../models/OrderModel');
const Student = require('../models/StudentModel');

exports.getOrders = async (req, res) => {
  const { query } = req.query;
  let orders = await Order.find().populate('student package photographer');

  if (query) {
    const lower = query.toLowerCase();
    orders = orders.filter((order) => {
      const student = order.student || {};
      return (
        student.name?.toLowerCase().includes(lower) ||
        student.qrCode === query ||
        student.className?.toLowerCase().includes(lower)
      );
    });
  }

  res.json(orders);
};

exports.createOrder = async (req, res) => {
  const order = await Order.create(req.body);
  res.status(201).json(order);
};

exports.assignPhotoNumber = async (req, res) => {
  const { photoNumber } = req.body;
  const order = await Order.findByIdAndUpdate(
    req.params.id,
    { photoNumber, status: 'completed' },
    { new: true }
  );

  if (!order) {
    return res.status(404).json({ message: 'Order not found' });
  }

  await Student.findByIdAndUpdate(order.student, { photoNumber });
  res.json(order);
};
