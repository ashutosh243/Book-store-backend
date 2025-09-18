const express=require('express');
const connect=require('./config/db');
const cookieParser=require('cookie-parser');
require('dotenv').config();
const PORT=8000;
const app=express();
connect(process.env.connection_string);
const userRoutes=require('./routes/users.routes');
const bookRoutes=require('./routes/book.routes');
const adminRoutes=require('./routes/admin.routes');


app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({extended:true}));

app.use('/api/user',userRoutes);
app.use('/api/book',bookRoutes);
app.use('/api/admin',adminRoutes);

app.listen(PORT,()=>{
   console.log(`server is connected on ${PORT}`);
}); 
 