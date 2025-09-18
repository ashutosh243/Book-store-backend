const user = require('../models/user.model');
const jwt=require('jsonwebtoken');

const authMiddleware = async (req, res,next) => {

    const token = req.cookies?.token;

    if (!token){

        return res.status(404).json({
            msg: "token not found",
            success: false
        });
    }

    try
    {
        const decode=jwt.verify(token,process.env.JWT_SECRET_KEY);
        req.user=decode;
        next();
    }
    catch(e)
    {
        console.log("Error in the middleware",e);
        return res.status.json({sucess:false,
            msg:"invalid token"
        });
    }


}
module.exports= authMiddleware;