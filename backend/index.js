import express from "express"
import connectDB from "./config/database";
import dotenv from "dotenv"
import userRouter from "./routes/userRouter";
import messageRouter from "./routes/messageRouter";
import cookieParser from "cookie-parser";
import authUserMiddleware from "./middlewares/authUserMiddleware.js";

dotenv.config();

const app = express();

// Middleware
//syntax: app.use(middleware)
app.use(express.json());
app.use(cookieParser());


// Routes 
app.use("/user", userRouter);
app.use("/msg", messageRouter);


const startServer = async ()=>{
    try{
        
        await connectDB();

       app.listen(process.env.PORT,()=>{
        console.log(`Server has started listenting at port 3000 ${process.env.PORT}`);
       })
    }
    catch(err){
        console.log(err);
    }
}


startServer();


