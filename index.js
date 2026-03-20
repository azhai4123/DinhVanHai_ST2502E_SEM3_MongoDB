// index.js
const express = require('express');
const connectDB = require('./config/db');   // kết nối DB từ file config/db.js
require('dotenv').config();                 // đọc biến môi trường từ file .env

const app = express();
const port = process.env.PORT || 3000;

// Middleware để parse JSON body
app.use(express.json());

// Kết nối tới MongoDB ngay khi server khởi động
connectDB();

// Route mặc định để test
app.get('/', (req, res) => {
  res.send('Server Express + MongoDB sẵn sàng!');
});

// Import routes cho Order
const orderRouter = require('./routes/orders');
app.use('/api/orders', orderRouter);

// Khởi động server
app.listen(port, () => {
  console.log(`Server chạy tại http://localhost:${port}`);
});