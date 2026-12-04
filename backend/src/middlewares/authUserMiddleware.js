import jwt from "jsonwebtoken";
import User from "../models/UserSchema.js";


const authUserMiddleware = async (req, res, next) => {
    try{
        // Implementation for authenticating the user
        // Check if the token is present in the request cookies
        const token = req.cookies.token;
        if(!token){
            return res.status(401).json({message: "Unauthorized"});
        }

        // verify signature of the token using jwt.verify
        //syntax: jwt.verify(token, secretOrPublicKey, [options, callback])
        const payload = jwt.verify(token, process.env.JWT_SECRET);
        
        // Check if the user exists in the database
        //payload.id is the user id stored in the token when it was created
        const existingUser = await User.findById(payload.id);
        if(!existingUser){
            return res.status(401).json({message: "Unauthorized"});
        }
        req.user = existingUser; // Attach the user object to the request for further use
        next(); // Call the next middleware or route handler


    }catch(err){
        console.log(err);
        res.status(401).json({message: "Unauthorized"});
    }
}

export default authUserMiddleware;