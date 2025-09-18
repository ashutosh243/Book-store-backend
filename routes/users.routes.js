let express=require('express');
let router=express.Router();
let {registerUser,loginUser,changePassword}=require('../controller/users.controller');

router.post('/register',registerUser);
router.post('/login',loginUser);
router.post('/changepassword/:id',changePassword);

module.exports=router;
