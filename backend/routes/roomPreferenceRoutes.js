const express = require("express");
const router = express.Router();
const RoomPreference = require("../models/RoomPreference");
const Room = require("../models/Room");

// Student submits preference
router.post("/create", async (req, res) => {
  try {
    const preference = new RoomPreference(req.body);
    await preference.save();

    res.json({
      message: "Room preference saved",
      preference,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Admin gets all preferences
router.get("/all", async (req, res) => {
  try {
    const preferences = await RoomPreference.find().populate(
      "studentId",
      "name email",
    );

    res.json(preferences);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// get students based on their preferences by room id
router.get("/students/:roomId", async (req, res) => {
    console.log("Fetching students for room ID:", req.params.roomId); // Debug log
  // fetch room details with room id
  try {
    const roomDetails = await Room.findById(req.params.roomId);
    if (!roomDetails) {
      return res.status(404).json({ error: "Room not found" });
    }
    const floor = roomDetails.floor;
    const roomType = roomDetails.roomType;
    console.log("floor", floor); // Debug log
    console.log("roomType", roomType); // Debug log
    const students = await RoomPreference.aggregate([
      {
        $match: {
          roomType,
          floor,
        },
      },
      {
        $lookup: {
          from: "users",
          localField: "studentId",
          foreignField: "_id",
          as: "student",
        },
      },
      {
        $unwind: "$student",
      },
      {
        $project: {
          _id: 0,
          studentId: "$student._id",
          name: "$student.name",
          email: "$student.email",
          preferences: {
            roomType: "$roomType",
            floor: "$floor",
          },
        },
      },
    ]);

    res.json(students);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
