const mongoose = require("mongoose");

const noticeSchema = new mongoose.Schema({

  title: {
    type: String,
    required: true
  },

  message: {
    type: String,
    required: true
  },

  createdAt: {
    type: Date,
    default: Date.now
  }

});

module.exports =
  mongoose.models.Notice ||
  mongoose.model("Notice", noticeSchema);