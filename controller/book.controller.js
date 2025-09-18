const Book = require('../models/book.model');
const { uploadTocloudinary, deleteFromCloudinary } = require('../utils/cloudinaryUpload');
const image = require('../models/image.model');
const fs=require('fs');

async function getBook(req, res) {

    try {
        let allbooks = await Book.find({});
        return res.status(200).json({
            success: true,
            books: allbooks
        })
    }
    catch (e) {
        console.log("Error in the book controller", e);
        return res.status(500).json({
            success: false,
            msg: e.message
        })
    }
}
async function getBookById(req, res) {

    const id = req.params.id;
    if (!id) {
        return res.status(400).json({ success: false, msg: "id is missing" });
    }

    try {
        const data = await Book.findById(id);
        if (data) return res.status(200).json({ sucess: true, book: data });
    }
    catch (e) {
        console.log("Error in the book controller", e);
        return res.status(500).json({
            success: false,
            msg: e.message
        });
    }
}
async function updateBook(req, res) {

    const { name, author, price } = req.body;
    const id = req.params.id;
    console.log(id);
    if (!id) {
        return res.status(400).json({ sucess: false, msg: "something is missing" });
    }

    try {
        const data = await Book.findByIdAndUpdate(id, { name: name, author: author, price: price }, { new: true });
        console.log(data);
        if (data) {
            return res.status(200).json({ sucess: true, msg: "book updated successfully", updatedBook: data });
        }
    }
    catch (e) {
        console.log("Error in the book controller", e);
        return res.status(500).json({ sucess: false, msg: e.message });

    }
}
async function createBook(req, res) {

    const { name, author, price } = req?.body;
    if (!name || !author || !price) {

        return res.status(400).json({
            sucess: false,
            message: "something is missing"
        });
    }

    try {

        let newbook = await Book.create({
            name: name,
            author: author,
            price: price,
        });

        if (newbook) {
            return res.status(200).json({
                sucess: true,
                msg: "Book is created successfully"
            })
        }
    }
    catch (e) {
        console.log("Error in creating a book ", e);
        return res.status(500).json({
            sucess: false,
            message: e.message
        });
    }
}
async function uploadFile(req, res) {

    if (!req.file) {
        return res.status(400).json({ success: false, msg: "No file uploaded" });
    }
    const result = await uploadTocloudinary(req.file.path);
    fs.unlinkSync(req.file.path);
    let newimage = await image.create({ url: result.url, publicId: result.public_id, uploadedBy: req.user.id });
    return res.status(200).json({
        success: true,
        data: newimage
    });

}
async function deleteFile(req, res) {

    const userId = req.user.id;
    const ImageId = req.params.id;

    const data = await image.findById(ImageId);
    if (!data) {
        return res.status(404).json({ success: false, msg: "File not found" });
    }

    if (data.uploadedBy.toString()!== userId) {
        return res.status(403).json({ success: false, msg: "not authorized to delete the file" });
    }
    await deleteFromCloudinary(data.publicId);
    
    const result = await wimage.findByIdAndDelete(ImageId);

    return res.status(200).json({ success: true, msg: "image is deleted" });
}
module.exports = { getBook, getBookById, updateBook, createBook, uploadFile, deleteFile };