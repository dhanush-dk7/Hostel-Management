const express = require("express");
const router = express.Router();
const Visitor = require("../models/Visitor");


// CREATE VISITOR
router.post("/create", async (req, res) => {

  try {

    const { visitorName, relation, studentId } = req.body;

    const visitor = new Visitor({
      visitorName,
      relation,
      studentId,
      visitDate: new Date()
    });

    await visitor.save();

    res.json({
      message: "Visitor added",
      visitor
    });

  } catch (error) {

    res.status(500).json({ error: error.message });

  }

});


// GET ALL VISITORS (LOG)
router.get("/all", async (req, res) => {

  const visitors = await Visitor.find()
    .populate("studentId", "name");

  res.json(visitors);

});


module.exports = router;