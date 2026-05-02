const express = require("express");
const router = express.Router();
const Maintenance = require("../models/Maintenance");


// CREATE MAINTENANCE REQUEST
router.post("/create", async (req, res) => {

  try {

    const { studentId, description,title } = req.body;
    console.log("Received maintenance data:", { studentId, description, }); // Debug log
    const request = new Maintenance({
      studentId,
      description,
      title,
      status: "pending"
    });

    await request.save();

    res.json({
      message: "Maintenance request submitted",
      request
    });

  } catch (error) {

    res.status(500).json({ error: error.message });

  }

});


// GET ALL REQUESTS (ADMIN)
router.get("/all", async (req, res) => {

  const requests = await Maintenance.find()
    .populate("studentId", "name");

  res.json(requests);

});


// GET STUDENT REQUESTS
router.get("/student/:studentId", async (req, res) => {

  const requests = await Maintenance.find({
    studentId: req.params.studentId
  });

  res.json(requests);

});


// UPDATE MAINTENANCE STATUS
router.put("/update/:id", async (req, res) => {

  const { status } = req.body;

  const request = await Maintenance.findByIdAndUpdate(
    req.params.id,
    { status },
    { new: true }
  );

  res.json(request);

});

module.exports = router;