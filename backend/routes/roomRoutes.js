const express = require("express");
const router = express.Router();
const Room = require("../models/Room");


// Create new room (Admin)
router.post("/create", async (req, res) => {
  try {

    const room = new Room(req.body);
    await room.save();

    res.json({
      message: "Room created",
      room
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// Assign student to room
router.put("/assign", async (req, res) => {
  try {

    const { roomId, studentId } = req.body;

    const room = await Room.findById(roomId);

    room.students.push(studentId);

    await room.save();

    res.json({
      message: "Student assigned to room",
      room
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// Get all rooms
router.get("/all", async (req, res) => {

  const rooms = await Room.find()
    .populate("students", "name email");

  res.json(rooms);

});


// Get student room
router.get("/student/:studentId", async (req, res) => {

  const room = await Room.findOne({
    students: req.params.studentId
  }).populate("students", "name");

  res.json(room);

});
// REMOVE STUDENT FROM ROOM
router.put("/remove-student", async (req, res) => {

  try {

    const { roomId, studentId } = req.body;

    const room = await Room.findById(roomId);

    room.students = room.students.filter(
      (s) => s.toString() !== studentId
    );

    await room.save();

    res.json({
      message: "Student removed from room",
      room
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

});

module.exports = router;