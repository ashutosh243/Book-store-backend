require('../config/cloudinaryConfig');
const cloudinary=require('cloudinary').v2;

const uploadTocloudinary = async (path) => {

    try {
        const result = await cloudinary.uploader.upload(path);
        return { url: result.secure_url, public_id: result.public_id };
    } catch (e) {
        console.log(e);
        return;
    }
}
const deleteFromCloudinary=async (public_id)=>{
     
    try{
         await cloudinary.uploader.destroy(public_id,{resource_type:'image'});
         return true;
    }
    catch(e)
    {
        console.log("Error in deleting file",e);
    }

}
module.exports={uploadTocloudinary,deleteFromCloudinary};
