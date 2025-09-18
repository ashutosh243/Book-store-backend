

const adminMiddleware = (req, res, next) => {

    const user = req.user;
    console.log(user);
    if (user.role === 'admin') {
        next();
    }

    return res.status(500).json({
        success: false,
        msg: "user is not admin"
    });


}
module.exports= adminMiddleware;