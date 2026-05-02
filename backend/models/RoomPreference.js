const mongoose = require("mongoose");

const roomPreferenceSchema = new mongoose.Schema({
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  roomType: {
    type: String,
    required: true
  },
  floor: {
    type: String
  },
  roommate: {
    type: String
  },
  location: {
    type: String
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("RoomPreference", roomPreferenceSchema);