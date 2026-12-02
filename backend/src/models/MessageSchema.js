import mongoose from "mongoose";

// MESSAGE SCHEMA
// Every document represents one individual message.

const messageSchema = new mongoose.Schema({

  // Identifies the user who owns this message.
  // Stored additionally for convenient user-specific queries.
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  // Identifies which conversation this message belongs to.
  chatId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Chat",
    required: true
  },

  // Identifies who sent the message.
  // User = Human message.
  // Assistant = AI-generated response.
  role: {
    type: String,
    enum: ["user", "assistant"],
    required: true
  },

  // Actual message content.
  content: {
    type: String,
    required: true
  },

  // Tokens attributable to this individual message.
  // Usually useful for assistant output or message-level analytics.
  tokens: {
    type: Number,
    default: 0
  },

  // Model usage information.
  // Usually populated on assistant responses.
  usage: {

    // Tokens consumed by the prompt.
    promptTokens: {
      type: Number,
      default: 0
    },

    // Tokens generated in the response.
    completionTokens: {
      type: Number,
      default: 0
    },

    // Total tokens for this model request.
    totalTokens: {
      type: Number,
      default: 0
    }

  }

}, {
  // Automatically creates createdAt and updatedAt.
  timestamps: true
});

// INDEX 1:
// Find messages belonging to a particular chat.
// Return them in chronological order.
messageSchema.index({
  chatId: 1,
  createdAt: 1
});

// INDEX 2:
// Find messages belonging to a particular user.
// Return latest messages first.
messageSchema.index({
  userId: 1,
  createdAt: -1
});

// Create Message model.
const Message = mongoose.model("Message", messageSchema);

export default Message;