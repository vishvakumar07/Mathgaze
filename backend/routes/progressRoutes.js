const express = require('express');
const router = express.Router();
const { saveLevelProgress, getAllProgress } = require('../controllers/progressController');
const { protect } = require('../middleware/authMiddleware');

router.post('/level/:levelId', protect, saveLevelProgress);
router.get('/', protect, getAllProgress);

module.exports = router;
