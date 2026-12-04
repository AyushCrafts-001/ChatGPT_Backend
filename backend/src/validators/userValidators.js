import {z} from "zod";

// Define a Zod schema for user signup validation
// This schema ensures that the user input meets the required criteria before proceeding with account creation.
export const signupValidator = z.object({
  name: 
        z.string()
        .trim()
        .min(3,"Name must be at least 3 characters long")
        .max(50,"Name must be at most 50 characters long"),
  
  age: 
        z.number()
        .min(10,"Age must be at least 10")
        .max(100,"Age must be at most 100")
        .optional(), // Age is optional but if provided, it must be between 10 and 100
  
  email: // Use preprocess to trim and convert the email to lowercase before validation
        //syntax: z.preprocess((value) => typeof value === "string" ? value.trim().toLowerCase() : "", z.email("Please provide a valid email address"))
        z.preprocess(
            (value) => typeof value === "string" ? value.trim().toLowerCase() : "", 
            z.email("Please provide a valid email address")
        ),
        
  password: 
        z.string()
        .trim()
        .min(8,"Password must be at least 8 characters long")
        .max(100,"Password must be at most 100 characters long")
        //regex is used to enforce password complexity requirements
        .regex(/[A-Z]/, "Password must contain at least one uppercase letter") 
        .regex(/[a-z]/, "Password must contain at least one lowercase letter")
        .regex(/[0-9]/, "Password must contain at least one number")
        .regex(/[^A-Za-z0-9]/, "Password must contain at least one special character")
});


// Define a Zod schema for user login validation
// This schema ensures that the user input meets the required criteria before proceeding with login.
export const loginValidator = z.object({
    email: 
        z.preprocess(
            (value) => typeof value === "string" ? value.trim().toLowerCase() : "", 
            z.email("Please provide a valid email address")
        ),

    password: 
        z.string()
        .trim()
        .min(8,"Password must be at least 8 characters long")
        .max(100,"Password must be at most 100 characters long")
        //regex is used to enforce password complexity requirements
        .regex(/[A-Z]/, "Password must contain at least one uppercase letter") 
        .regex(/[a-z]/, "Password must contain at least one lowercase letter")
        .regex(/[0-9]/, "Password must contain at least one number")
        .regex(/[^A-Za-z0-9]/, "Password must contain at least one special character")
});