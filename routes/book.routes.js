const express=require('express');
const router=express.Router();
const {getBook,getBookById,createBook,updateBook}=require('../controller/book.controller');


router.get('/get',getBook);
router.get('/get/:id',getBookById);
router.post('/create',createBook);
router.put('/update/:id',updateBook);

module.exports=router;




