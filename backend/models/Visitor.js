const mongoose = require("mongoose");

const visitorSchema = new mongoose.Schema({

  visitorName: {
    type: String,
    required: true
  },

  relation: {
    type: String
  },

  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  visitDate: {
    type: Date,
    default: Date.now
  }

});

module.exports = mongoose.model("Visitor", visitorSchema);