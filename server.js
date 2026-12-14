require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const diaryRoutes = require('./routes/diaries');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB 연결 성공'))
  .catch((err) => console.error('MongoDB 연결 실패:', err));

app.use('/api/diaries', diaryRoutes);

if (process.env.VERCEL !== '1') {
  app.listen(3000, () => console.log('http://localhost:3000 실행 중'));
}

module.exports = app;
