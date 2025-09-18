const express = require('express');
const router = express.Router();
const authMiddleware =require('../middleware/auth.middleware');
const adminController  = require('../controller/admin.controller');
const adminMiddleware=require('../middleware/admin.middleware');

router.get('/check',authMiddleware,adminMiddleware,adminController);

module.exports = router;