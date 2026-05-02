const express = require("express");
const router = express.Router();

const User = require("../models/User");
const Room = require("../models/Room");
const Complaint = require("../models/Complaint");
const Maintenance = require("../models/Maintenance");
const Fee = require("../models/Fee");

router.get("/stats", async (req, res) => {

  try {

    const totalStudents = await User.countDocuments({ role: "student" });

    const roomsAllocated = await Room.countDocuments({
      students: { $exists: true, $not: { $size: 0 } }
    });

    const pendingComplaints = await Complaint.countDocuments({
      status: "pending"
    });

    const pendingMaintenance = await Maintenance.countDocuments({
      status: "pending"
    });

    const pendingFees = await Fee.countDocuments({
      status: { $ne: "paid" }
    });

    res.json({
      totalStudents,
      roomsAllocated,
      pendingComplaints,
      pendingMaintenance,
      pendingFees
    });

  } catch (error) {

    res.status(500).json({ error: error.message });

  }

});

module.exports = router;