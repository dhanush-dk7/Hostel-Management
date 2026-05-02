const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const userRoutes = require("./routes/userRoutes");
const cors = require("cors");
const leaveRoutes = require("./routes/leaveRoutes");
const complaintRoutes = require("./routes/complaintRoutes");
const roomPreferenceRoutes = require("./routes/roomPreferenceRoutes");
const roomRoutes = require("./routes/roomRoutes");
const maintenanceRoutes = require("./routes/maintenanceRoutes");
const feeRoutes = require("./routes/feeRoutes");
const visitorRoutes = require("./routes/visitorRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const noticeRoutes = require("./routes/noticeRoutes");




dotenv.config();

const app = express();

// connect database
connectDB();

app.use(cors());


app.use(express.json());
app.use("/api/users", userRoutes);
app.use("/api/leave", leaveRoutes);
app.use("/api/complaints", complaintRoutes);
app.use("/api/room-preference", roomPreferenceRoutes);
app.use("/api/rooms", roomRoutes);
app.use("/api/maintenance", maintenanceRoutes);
app.use("/api/fees", feeRoutes);
app.use("/api/visitors", visitorRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/notices", noticeRoutes);
app.get("/", (req, res) => {
  res.send("Smart Hostel Backend Running");
});

app.get("/api/test", (req, res) => {
  res.json({ message: "Backend working successfully" });
});


const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});