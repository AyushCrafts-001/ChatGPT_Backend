import User from "../models/userModel.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { signupValidator, loginValidator } from "../validators/userValidators.js";



// Function to create a JWT token
const createToken = (userId, email) => {
    if(!process.env.JWT_SECRET){
        throw new Error("JWT_SECRET is not defined in the environment variables"); 
    }

    //syntax: jwt.sign(payload, secretOrPrivateKey, [options, callback])
    const token = jwt.sign({userId, email}, process.env.JWT_SECRET, {expiresIn: "1h"});
    return token;
};

//The cookie options for setting the JWT token in the response
const cookieOptions = {
    httpOnly: true, // Cookie cannot be accessed via JavaScript
    secure: false, // Set to true if using HTTPS
    maxAge: 60*60*1000 // 1 hour
};


export const signup = async (req,res)=>{
    try {
        // Validate the request body
        //syntax: schema.safeParse(data)
        // The safeParse method returns an object with a success property and either data or error.
        const validationResult = signupValidator.safeParse(req.body);

        if(!validationResult.success){
            // If validation fails, return a 400 Bad Request response with the error message
            return res.status(400).json({message: validationResult.error.issues[0].message});
        }

        const {name, email, age, password} = validationResult.data;

        // Check if the user already exists
        const user = await User.findOne({email});

        if(user){
            return res.status(409).json({message: "email already exists"});
        }

        // Hash the password with bcrypt
        //syntax: bcrypt.hash(data, saltRounds)
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create a new user in the database
        const newUser = await User.create({
            name,
            email,
            age,
            password: hashedPassword
        });

        // Generate JWT token
        const token = createToken(newUser._id, newUser.email);

        // Set the token in a cookie
        //syntax: res.cookie(name, value, options)
        res.cookie("token", token, cookieOptions);

        // Send a success response
        res.status(201).json({message: "User created successfully"});

    } catch (error) {
        res.status(500).json({message: "Internal server error"});
    }
}


export const login = async (req,res)=>{
    try{

        const validationResult = loginValidator.safeParse(req.body);

        if(!validationResult.success){
            return res.status(400).json({message: validationResult.error.issues[0].message});
        }

        const {email, password} = validationResult.data;

        const existingUser = await User.findOne({email});

        if(!existingUser){
            return res.status(404).json({message: "User not found"});
        }

        // Compare the provided password with the hashed password
        //syntax: bcrypt.compare(data, encrypted)
        const isMatch = await bcrypt.compare(password, existingUser.password);

        if(!isMatch){
            return res.status(401).json({message: "Invalid credentials"});
        }

        // Generate JWT token
        const token = createToken(existingUser._id, existingUser.email);

        // Set the token in a cookie
        res.cookie("token", token, cookieOptions);

        // Send a success response
        res.status(200).json({message: "Login successful",
            name: existingUser.name,
            email: existingUser.email,
            age: existingUser.age,
            usage: existingUser.usage
        });

    } catch (error) {
        res.status(500).json({message: "Internal server error"});
    }
}

export const logout = async (req,res)=>{
    // Clear the token cookie
    //syntax: res.clearCookie(name, options)
   res.clearCookie("token", {
    httpOnly: true,
    secure: false, // Set to true if using HTTPS
   });
   res.status(200).json({message: "Logout successful"});
}


export const profile = async (req,res)=>{
    try{
        const existingUser = req.user; // The user object is attached to the request by the authUserMiddleware
        res.status(200).json({
            name: existingUser.name,
            email: existingUser.email,
            age: existingUser.age,
            usage: existingUser.usage
        });

    } catch (error) {
        res.status(500).json({message: "Internal server error"});
    }
}
