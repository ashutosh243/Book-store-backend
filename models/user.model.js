const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({

    name: {
        type: String,
        unique: true,
        trim: true,
        required: true
    },
    password: {
        type: String,
        required: true,
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});
module.exports = mongoose.model('user', userSchema);