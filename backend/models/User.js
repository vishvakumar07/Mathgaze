const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    name: { type: String, default: '' },
    gender: { type: String, default: '' },
    dob: { type: Date },
    age: { type: Number, default: 0 },
    avatar: { type: String, default: null },
    points: { type: Number, default: 0 },
    stars: { type: Number, default: 0 },
    onboardingStatus: { type: String, default: 'WELCOME' },

    // Timer state
    timerStartTime: { type: Date, default: null },
    timerExpired: { type: Boolean, default: false },
    lastPlayDate: { type: String, default: null }, // e.g. "2024-05-20"
}, {
    timestamps: true
});

// Password hashing middleware
userSchema.pre('save', async function (next) {
    if (!this.isModified('password')) {
        return next();
    }
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
});

module.exports = mongoose.model('User', userSchema);
