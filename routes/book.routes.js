const express=require('express');
const router=express.Router();
const {getBook,getBookById,createBook,updateBook,uploadFile,deleteFile}=require('../controller/book.controller');
const upload =require('../config/multerConfig');
const authMiddleware=require('../middleware/auth.middleware');


router.get('/get',getBook);
router.get('/get/:id',getBookById);
router.post('/create',createBook);
router.put('/update/:id',updateBook);
router.post('/upload',authMiddleware,upload.single('file'),uploadFile);
router.get('/delete/:id',authMiddleware,deleteFile);

module.exports=router;




