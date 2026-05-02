const express = require("express");
const router = express.Router();
const Complaint = require("../models/Complaint");


// CREATE COMPLAINT
router.post("/create", async (req, res) => {

  try {

    const { studentId, description, title } = req.body;
console.log("Received complaint data:", { studentId, description }); // Debug log
    const complaint = new Complaint({
      studentId,
      description,
      title,
      status: "pending"
    });

    await complaint.save();

    res.json({
      message: "Complaint submitted",
      complaint
    });

  } catch (error) {

    res.status(500).json({ error: error.message });

  }

});


// GET ALL COMPLAINTS (ADMIN)
router.get("/all", async (req, res) => {

  const complaints = await Complaint.find()
    .populate("studentId", "name");

  res.json(complaints);

});


// GET STUDENT COMPLAINTS
router.get("/student/:studentId", async (req, res) => {

  const complaints = await Complaint.find({
    studentId: req.params.studentId
  });

  res.json(complaints);

});


// UPDATE COMPLAINT STATUS
router.put("/update/:id", async (req, res) => {

  const { status } = req.body;

  const complaint = await Complaint.findByIdAndUpdate(
    req.params.id,
    { status },
    { new: true }
  );

  res.json(complaint);

});

module.exports = router;