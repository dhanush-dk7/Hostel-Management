const mongoose = require("mongoose");

const roomSchema = new mongoose.Schema({
  roomNumber: {
    type: String,
    required: true
  },

  roomType: {
    type: String,
    enum: ["single", "double", "triple"]
  },

  floor: String,

  students: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    }
  ]
});

module.exports = mongoose.model("Room", roomSchema);