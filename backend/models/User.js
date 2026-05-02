const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({

  name: String,

  email: String,

  password: String,

  role: {
    type: String,
    enum: ["admin", "student"],
    default: "student"
  },

  phone: String,

  parentPhone: String,

  dob: {
    type: Date
  }

});

module.exports =
  mongoose.models.User || mongoose.model("User", userSchema);