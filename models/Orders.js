const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  product_id: String,
  product_name: String,
  size: String,
  price: Number,
  quantity: Number
});

const orderSchema = new mongoose.Schema({
  orderid: { type: Number, required: true, unique: true },
  products: [productSchema],
  total_amount: Number,
  delivery_address: String
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);