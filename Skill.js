const mongoose = require("mongoose");

const skillSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: {
    type: String,
    enum: ["frontend", "backend", "database", "devops", "tools", "other"],
    required: true,
  },
  proficiency: { type: Number, min: 1, max: 100, default: 80 },
  icon: { type: String },
  order: { type: Number, default: 0 },
});

module.exports = mongoose.model("Skill", skillSchema);
