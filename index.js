const express=require('express');
const connect=require('./config/db');
require('dotenv').config();
const PORT=process.env.PORT||8000
const app=express();
connect(process.env.connection_string);
const userRoutes=require('./routes/users.routes');
const bookRoutes=require('./routes/users.routes');



app.use('/api/user',userRoutes);
app.use('/api/book',bookRoutes);




  
app.listen(PORT,()=>{
   console.log(`server is connected on ${PORT}`);
});
 