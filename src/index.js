import dotenv from 'dotenv';
import express from 'express';


import cookieParser from "cookie-parser"
import {connectDB} from './db/index.js';
dotenv.config({
    path:'../.env'
});
import {userRouter} from "./routes/user.routes.js";
import {blogRouter} from "./routes/blog.routes.js";
import {commentRouter} from "./routes/comment.routes.js";

const app=express();
app.use(express.json());
app.use(cookieParser());


//routes

app.use('/api/user',userRouter);
app.use('/api/blog',blogRouter);
app.use('/api/comment',commentRouter);

connectDB().then(()=>{
    
    app.listen(process.env.PORT,()=>{
        console.log(`Server is running on port:${process.env.PORT}`);
    });
})
.catch((error)=>{
    console.error('Failed to connect to the database:', error);
});





