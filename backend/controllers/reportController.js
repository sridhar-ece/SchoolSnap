const Order = require('../models/OrderModel');

exports.getReports = async (req, res) => {
  const totalOrders = await Order.countDocuments();
  const completedOrders = await Order.countDocuments({ status: 'completed' });
  res.json({ totalOrders, completedOrders });
};
