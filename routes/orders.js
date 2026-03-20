const express = require('express');
const router = express.Router();
const Order = require('../models/Orders');

// Thêm nhiều đơn hàng
router.post('/many', async (req, res) => {
  try {
    const orders = await Order.insertMany(req.body);
    res.status(201).json(orders);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Sửa địa chỉ giao hàng
router.put('/:orderid/address', async (req, res) => {
  try {
    const order = await Order.findOneAndUpdate(
      { orderid: req.params.orderid },
      { delivery_address: req.body.delivery_address },
      { new: true }
    );
    res.json(order);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Xóa đơn hàng
router.delete('/:orderid', async (req, res) => {
  try {
    await Order.deleteOne({ orderid: req.params.orderid });
    res.json({ message: 'Xóa thành công' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Đọc tất cả đơn hàng
router.get('/', async (req, res) => {
  try {
    const orders = await Order.find();
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Tính tổng số tiền
router.get('/total', async (req, res) => {
  try {
    const result = await Order.aggregate([
      { $group: { _id: null, grand_total: { $sum: "$total_amount" } } }
    ]);
    res.json(result[0]);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Đếm sản phẩm 'somi'
router.get('/count/somi', async (req, res) => {
  try {
    const count = await Order.countDocuments({ "products.product_id": "somi" });
    res.json({ count });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;