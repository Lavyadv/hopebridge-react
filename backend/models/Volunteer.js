const mongoose = require("mongoose");

const volunteerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String, required: true },
  address: { type: String, required: true },
  skills: [{ type: String }],
  availability: {
    type: String,
    enum: ["Full-time", "Part-time", "Weekends"],
    required: true,
  },
  experience: { type: String },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Volunteer", volunteerSchema);
