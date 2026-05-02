const express = require("express");
const router = express.Router();
const Fee = require("../models/Fee");


// CREATE FEE
router.post("/create", async (req, res) => {

  const { studentId, totalFee, paidAmount, semester } = req.body;

  const remainingAmount = totalFee - paidAmount;

  let status = "pending";

  if (paidAmount > 0 && remainingAmount > 0) status = "partial";

  if (remainingAmount === 0) status = "paid";

  const fee = new Fee({
    studentId,
    totalFee,
    paidAmount,
    remainingAmount,
    semester,
    status
  });

  await fee.save();

  res.json(fee);
});


// GET ALL FEES
router.get("/all", async (req, res) => {

  const fees = await Fee.find()
    .populate("studentId", "name email");

  res.json(fees);
});


// GET STUDENT FEE
router.get("/student/:studentId", async (req, res) => {

  const fee = await Fee.findOne({
    studentId: req.params.studentId
  });

  res.json(fee);
});


// EDIT FEE
router.put("/edit/:id", async (req, res) => {

  const { totalFee, paidAmount, semester } = req.body;

  const remainingAmount = totalFee - paidAmount;

  let status = "pending";

  if (paidAmount > 0 && remainingAmount > 0) status = "partial";

  if (remainingAmount === 0) status = "paid";

  const fee = await Fee.findByIdAndUpdate(
    req.params.id,
    {
      totalFee,
      paidAmount,
      remainingAmount,
      semester,
      status
    },
    { new: true }
  );

  res.json(fee);
});
// DELETE FEE
router.delete("/delete/:id", async (req, res) => {

  try {

    await Fee.findByIdAndDelete(req.params.id);

    res.json({
      message: "Fee record deleted successfully"
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

});

module.exports = router;