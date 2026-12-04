import express from "express";
import authUserMiddleware from "../middlewares/authUserMiddleware.js";
import { createChat, getRecentChats, getSingleChat, deleteChat } from "../controllers/chatController.js";

const chatRouter = express.Router();
chatRouter.use(authUserMiddleware); // Apply the authUserMiddleware to all routes in this router

chatRouter.post("/createChat", createChat);
chatRouter.get("/getRecentChats", getRecentChats);
chatRouter.get("/:chatId", getSingleChat);
chatRouter.delete("/:chatId", deleteChat);

export default chatRouter;