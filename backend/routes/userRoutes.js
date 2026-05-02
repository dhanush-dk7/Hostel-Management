const express = require("express");
const router = express.Router();
const User = require("../models/user");
const bcrypt = require("bcryptjs");

// Create Student
router.post("/create-student", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);

    const student = new User({
      name,
      email,
      password: hashedPassword,
      role: "student",
    });

    await student.save();

    res.status(201).json({
      message: "Student created successfully",
      student,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// get all student with name ,email and room details (room details take from room collection)
router.get("/students", async (req, res) => {
  try {
    const students = await User.aggregate([
      {
        $match: { role: "student" },
      },
      {
        $lookup: {
          from: "rooms",
          let: { userId: "$_id" },
          pipeline: [
            {
              $match: {
                $expr: {
                  $in: ["$$userId", "$students"], // 🔥 key change
                },
              },
            },
          ],
          as: "room",
        },
      },
      {
        $unwind: {
          path: "$room",
          preserveNullAndEmptyArrays: true, // include students without room
        },
      },
      {
        $project: {
          name: 1,
          email: 1,
          phone: 1,
          parentPhone: 1,
          dob: 1,
          roomNumber: "$room.roomNumber",
          roomType: "$room.roomType",
          floor: "$room.floor",
        },
      },
    ]);

    res.json(students);
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
});

router.put("/students/:id", async (req, res) => {
  try {
    const { id } = req.params;

    // Allowed fields only
    const allowedUpdates = [
      "name",
      "email",
      "phone",
      "parentPhone",
      "dob"
    ];

    const updates = {};

    // Filter only allowed fields
    Object.keys(req.body).forEach((key) => {
      if (allowedUpdates.includes(key)) {
        updates[key] = req.body[key];
      }
    });

    const updatedStudent = await User.findByIdAndUpdate(
      id,
      { $set: updates },
      { new: true, runValidators: true }
    ).select("-password -role"); // extra safety

    if (!updatedStudent) {
      return res.status(404).json({
        message: "Student not found"
      });
    }

    res.json(updatedStudent);

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
});

// Create Admin
router.post("/create-admin", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const admin = new User({
      name,
      email,
      password: hashedPassword,
      role: "admin",
    });

    await admin.save();

    res.status(201).json({
      message: "Admin created successfully",
      admin,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post("/register", async (req, res) => {
  try {
    const { name, email, password, role, phone, parentPhone, dob } = req.body;

    const user = new User({
      name,
      email,
      password,
      role,
      phone,
      parentPhone,
      dob,
    });

    await user.save();

    res.json({
      message: "User created successfully",
      user,
    });
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
});

// Login API
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // find user
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({
        message: "User not found",
      });
    }

    // compare password
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid password",
      });
    }

    res.json({
      message: "Login successful",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

