const express = require('express');
const router = express.Router();
const Diary = require('../Diary.js');

// 일기 전체 조회
router.get('/', async (req, res) => {
  try {
    const diaries = await Diary.find().sort({ createdAt: -1 });
    res.json(diaries);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 일기 작성
router.post('/', async (req, res) => {
  try {
    const { title, content } = req.body;
    const newDiary = await Diary.create({ title, content });
    res.status(201).json(newDiary);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// 일기 수정
router.put('/:id', async (req, res) => {
  try {
    const { title, content } = req.body;
    const updated = await Diary.findByIdAndUpdate(
      req.params.id,
      { title, content },
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// 일기 삭제
router.delete('/:id', async (req, res) => {
  try {
    await Diary.findByIdAndDelete(req.params.id);
    res.json({ message: '삭제 완료' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
