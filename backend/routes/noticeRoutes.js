const express = require("express");
const router = express.Router();
const Notice = require("../models/Notice");


// CREATE NOTICE (ADMIN)
router.post("/create", async (req, res) => {

  try {

    const { title, message } = req.body;

    const notice = new Notice({
      title,
      message
    });

    await notice.save();

    res.json({
      message: "Notice posted successfully",
      notice
    });

  } catch (error) {

    res.status(500).json({ error: error.message });

  }

});


// GET ALL NOTICES
router.get("/all", async (req, res) => {

  const notices = await Notice.find()
    .sort({ createdAt: -1 });

  res.json(notices);

});


// DELETE NOTICE
router.delete("/delete/:id", async (req, res) => {

  await Notice.findByIdAndDelete(req.params.id);

  res.json({
    message: "Notice deleted"
  });

});

module.exports = router;