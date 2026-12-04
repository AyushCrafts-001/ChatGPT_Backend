import mongoose from "mongoose";

// USER SCHEMA
// Defines the structure of every user document.

const userSchema = new mongoose.Schema({

  // User's display name
  name: {
    type: String,
    required: true,
    trim: true,
    minlength: 3,
    maxlength: 50
  },

  // User's age (optional)
  age: {
    type: Number,
    min: 10,
    max: 100
  },

  // Email must be unique for every account.
  // MongoDB creates a unique index for this field.
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },

  // Store only the hashed password.
  // Never store plain-text passwords.
  password: {
    type: String,
    required: true
  },

  // User's token usage information.
  // Embedded because this data is small and belongs to User.
  usage: {

    // Tokens consumed during the current billing period.
    tokenUsed: {
      type: Number,
      default: 0
    },

    // Maximum tokens allowed during the period.
    tokenLimit: {
      type: Number,
      default: 10000
    },

    // When the current usage period resets.
    resetAt: {
      type: Date,
      default: new Date(Date.now() + 5 * 60 * 60 * 1000) // 5 hours from now this is just a placeholder, you can set it to your desired reset time
    },

    // Lifetime token consumption.
    totalTokenUsed: {
      type: Number,
      default: 0
    }

  }

}, {
  // Automatically creates createdAt and updatedAt fields.
  timestamps: true
});

// Creates the User model.
// Mongoose uses the users collection by default.
const User = mongoose.model("User", userSchema);

export default User;