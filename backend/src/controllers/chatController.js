import Chat from "../models/chatModel.js";
import Message from "../models/messageModel.js";

//req.user : Have the user information from the authentication middleware

export const getRecentChat = async (req, res) => {
    try {
        //last 20 chats fetched from the database
        const chats = await Chat.find({ userId: req.user._id }) //userId is fetched from the authentication middleware
        .select("topic model messageCount usage updatedAt createdAt") //select only the required fields from the database
        .sort({ updatedAt: -1 })  //recent chats first
        .limit(20);
        res.status(200).json(chats);
    }catch (error) {
        console.error("Error fetching recent chats:", error);
        res.status(500).json({ message: "Internal server error" });
    }
}


export const getSingleChat = async (req, res) => {
    try {
        const { chatId } = req.params;

        const chat = await Chat.findOne({ _id: chatId, userId: req.user._id });

        if (!chat) {
            return res.status(404).json({ message: "Chat not found" });
        }

        res.status(200).json({
            chatId: chat._id,
            userId: chat.userId,
            topic: chat.topic,
            usage: chat.usage
        });
    }catch (error) {
        console.error("Error fetching recent chats:", error);
        res.status(500).json({ message: "Internal server error" });
    }
}


export const createChat = async (req, res) => {
    try {        
        const { topic, model } = req.body;
        if (!topic || !model) {
            return res.status(400).json({ message: "Topic and model are required" });
        }

        const chats= await Chat.create({
            userId: req.user._id, //userId is fetched from the authentication middleware
            topic,
            model
        });
        res.status(201).json({
            chatId: chats._id,
            topic: chats.topic,
            model: chats.model,
            createdAt: chats.createdAt
        });


    }catch (error) {
        console.error("Error fetching recent chats:", error);
        res.status(500).json({ message: "Internal server error" });
    }
}


export const deleteChat = async (req, res) => {
    try {
        const { chatId } = req.params;
        

        const chat = await Chat.findOne({ _id: chatId, userId: req.user._id });

        if (!chat) {
            return res.status(404).json({ message: "Chat not found" });
        }

        await Chat.deleteOne({ _id: chatId}); // Delete the chat
        await Message.deleteMany({ chatId: chat._id }); // Delete all messages
        
        res.status(200).json({ message: "Chat deleted successfully" });

    }catch (error) {
        console.error("Error fetching recent chats:", error);
        res.status(500).json({ message: "Internal server error" });
    }
}