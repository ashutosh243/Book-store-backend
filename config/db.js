const mongoose=require('mongoose');


async function connect(url){
    try{
        await mongoose.connect(url)
        console.log("Database is connected");
    }
    catch(e)
    {
        console.log("Error is the database connection :", e);
    }
}
module.exports=connect;