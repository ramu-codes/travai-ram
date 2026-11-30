/** File: models/AIChatHistory.js — Legacy per-user/city conversation history; not used by the V2 planner. */
const mongoose = require('mongoose');

const MessageSchema = new mongoose.Schema(
  {
    role: { type: String, enum: ['user', 'assistant', 'system'], required: true },
    text: { type: String, required: true },
  },
  { timestamps: true }
);

const AIChatHistorySchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    city: { type: mongoose.Schema.Types.ObjectId, ref: 'City', required: true, index: true },
    messages: [MessageSchema],
  },
  { timestamps: true }
);

// One history document per (user, city) conversation
AIChatHistorySchema.index({ user: 1, city: 1 }, { unique: true });

module.exports = mongoose.model('AIChatHistory', AIChatHistorySchema);

