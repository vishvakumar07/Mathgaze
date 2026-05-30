const express = require('express');
const router = express.Router();
const { updateProfile, updateTimer } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

router.put('/profile', protect, updateProfile);
router.patch('/timer', protect, updateTimer);

module.exports = router;
