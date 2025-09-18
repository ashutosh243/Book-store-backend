const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
    name: {
        type: String,
        unique: true,
        trim: true,
        required: true
    },
    author: {
        type: String,
        required: true,
        trim: true,
    },
    price: {
        type: String,
        requied: true,
        trim: true,
    }
});
module.exports = mongoose.model('book', bookSchema);