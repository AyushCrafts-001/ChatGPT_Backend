import express from "express"
import connectDB from "./config/database";
import dotenv from "dotenv"
import userRouter from "./routes/userRouter";
import messageRouter from "./routes/messageRouter";
import cookieParser from "cookie-parser";
import chatRouter from "./routes/chatRouter.js";

dotenv.config();

// Create an instance of the Express application
const app = express();

// Middleware
//syntax: app.use(middleware)
app.use(express.json());
app.use(cookieParser());


// Routes 
//syntax: app.use(path, router)
app.use("/user", userRouter);
app.use("/msg", messageRouter);
app.use("/chat", chatRouter);

// Start the server and connect to the database
const startServer = async ()=>{
    try{
        await connectDB();

       app.listen(process.env.PORT,()=>{
        console.log(`Server has started listenting at port 3000 ${process.env.PORT}`);
       })
    }
    catch(error){
        console.log(error);
    }
}

// Call the startServer function to initiate the server and database connection
startServer();


