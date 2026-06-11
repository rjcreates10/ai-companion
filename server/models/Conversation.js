const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema({
  role: { type: String, enum: ["user", "assistant"], required: true },
  content: { type: String, required: true },
}, { _id: false });

const conversationSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  characterId: { type: String, required: true },
  characterName: { type: String, required: true },
  title: { type: String, default: "" },
  messages: [messageSchema],
}, { timestamps: true });

conversationSchema.index({ userId: 1, characterId: 1, updatedAt: -1 });

module.exports = mongoose.model("Conversation", conversationSchema);
