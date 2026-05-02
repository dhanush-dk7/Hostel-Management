const express = require("express");
const router = express.Router();
const Leave = require("../models/Leave");


// Create Leave Request
router.post("/create", async (req, res) => {
  try {
    const { studentId, reason, fromDate, toDate } = req.body;

    const leave = new Leave({
      studentId,
      reason,
      fromDate,
      toDate
    });

    await leave.save();

    res.status(201).json({
      message: "Leave request submitted",
      leave
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// Get All Leave Requests (Admin)
router.get("/all", async (req, res) => {
  try {
    const leaves = await Leave.find().populate("studentId", "name email");

    res.json(leaves);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// Update Leave Status (Admin)
router.put("/update/:id", async (req, res) => {
  try {
    const { status } = req.body;

    const leave = await Leave.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    res.json({
      message: "Leave status updated",
      leave
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
// Get leave requests of a specific student
router.get("/student/:studentId", async (req, res) => {
  try {
    const leaves = await Leave.find({
      studentId: req.params.studentId
    });

    res.json(leaves);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
module.exports = router;