const moongoose = require('mongoose');

const bookSchema = new moongoose.Schema({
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
        unique: true
    },
    price: {
        type: String,
        requied: true,
        trim: true,
        unique: true
    }
});
module.exports = mongoose.model('book', bookSchema);