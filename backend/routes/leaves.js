
const express = require("express");
const Leave = require("../models/Leave");
const { protect, adminOnly } = require("../middleware/authMiddleware");

const router = express.Router();

// EMPLOYEE: APPLY FOR LEAVE
router.post("/", protect, async (req, res) => {
  try {
    if (req.user.role !== "employee") {
      return res.status(403).json({
        message: "Only employees can apply for leave"
      });
    }

    const { leaveType, days } = req.body;

    const allowedTypes = [
      "Casual Leave",
      "Medical Leave",
      "Maternity Leave"
    ];

    if (!allowedTypes.includes(leaveType)) {
      return res.status(400).json({
        message: "Please select a valid leave type"
      });
    }

    const numberOfDays = Number(days);

    if (!Number.isInteger(numberOfDays) || numberOfDays < 1) {
      return res.status(400).json({
        message: "Enter a valid number of leave days"
      });
    }

    const application = await Leave.create({
      employee: req.user._id,
      leaveType,
      days: numberOfDays
    });

    res.status(201).json({
      message: "Leave application submitted successfully!",
      application
    });

  } catch (error) {
    console.error("Leave application error:", error);

    res.status(500).json({
      message: "Could not submit leave application"
    });
  }
});


// EMPLOYEE: VIEW OWN APPLICATIONS
router.get("/my", protect, async (req, res) => {
  try {
    if (req.user.role !== "employee") {
      return res.status(403).json({
        message: "Employee access required"
      });
    }

    const applications = await Leave.find({
      employee: req.user._id
    }).sort({ submittedAt: -1 });

    res.json(applications);

  } catch (error) {
    res.status(500).json({
      message: "Could not load your applications"
    });
  }
});


// ADMIN: VIEW ALL APPLICATIONS
router.get("/", protect, adminOnly, async (req, res) => {
  try {
    const applications = await Leave.find()
      .populate("employee", "name email")
      .sort({ submittedAt: -1 });

    res.json(applications);

  } catch (error) {
    res.status(500).json({
      message: "Could not load applications"
    });
  }
});


// ADMIN: APPROVE OR REJECT APPLICATION
router.patch("/:id/status", protect, adminOnly, async (req, res) => {
  try {
    const { status } = req.body;

    if (!["Approved", "Rejected"].includes(status)) {
      return res.status(400).json({
        message: "Invalid application status"
      });
    }

    const application = await Leave.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!application) {
      return res.status(404).json({
        message: "Leave application not found"
      });
    }

    res.json({
      message: `Application ${status.toLowerCase()} successfully`,
      application
    });

  } catch (error) {
    res.status(500).json({
      message: "Could not update application status"
    });
  }
});

module.exports = router;
