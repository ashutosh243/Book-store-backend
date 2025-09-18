const User = require('../models/user.model');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

async function registerUser(req, res) {

    const { email, password, role } = req?.body;

    if (!email || !password || !role) {
        return res.status(400).json({ msg: "something is missing" });
    }
    const check_user = await User.findOne({ email: email });
    if (check_user){
        return res.status(400).json({
            success: false,              //return is needed with res.json because it does not stop execution of function 
            msg: "user already exists"
        });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    try {
        const data = await User.create({
            email: email,
            password: hashedPassword,
            role: role
        });
        if (data) {

            return res.status(201).json({
                success: true,
                msg: "user is registered successfully"
            });
        }
    }
    catch (e) {
        console.log("Error in the user register", e);
    }
}

async function loginUser(req, res) {

    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({
            success: false,
            msg: "something is missing"
        });
    }
    const exist_user = await User.findOne({ email: email });
    if (!exist_user) {
        return res.status(400).json({
            success: false,
            msg: "invalid email password"
        });
    }

    //password check----
    let isCorrectPassword = await bcrypt.compare(password, exist_user.password);
    if (!isCorrectPassword) {
        return res.status(400).json({
            success: false,
            msg: "invalid email password"
        });
    }


    //token create-----
    let token = jwt.sign({ id: exist_user._id, role: exist_user.role }, process.env.JWT_SECRET_KEY, { expiresIn: '15m' });
    return res.cookie("token", token, { httpOnly: true, maxAge: 15 * 60 * 1000 }).json({
        success: true,
        msg: "user is logedIn successfully",
    });
}
const changePassword = async (req, res) => {

    const id = req.params.id;
    const { oldPassword, newPassword } = req.body;
    const user = await User.findById(id);
    if(!user)return res.status(404).json({success:false,msg:"user does not exist"});

    const isSame=await bcrypt.compare(oldPassword,user.password);
    if(!isSame)return res.status(400).json({success:false,msg:"oldPassword and newPassword should be same"});


    const hash = await bcrypt.genSalt(10);
    const newHashPassword = await bcrypt.hash(newPassword, hash);

    const result = await User.findByIdAndUpdate(id, {$set: { password: newHashPassword } }, { new: true });
    

    return res.status(200).json({ success: true, msg: "password updated successfully" });
}
module.exports = { registerUser, loginUser, changePassword };

