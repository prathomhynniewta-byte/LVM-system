
const express = require("express");
const Leave = require("../models/Leave");
const { protect, adminOnly } = require("../middleware/authMiddleware");

const router = express.Router();

// ANNUAL LEAVE LIMIT
const TOTAL_LEAVE_DAYS = 30;

// Get calendar year date range
const getYearRange = (date = new Date()) => {
    const year = new Date(date).getFullYear();

    return {
        start: new Date(year, 0, 1),
        end: new Date(year + 1, 0, 1)
    };
};

// Calculate total days from applications
const calculateDays = (applications) => {
    return applications.reduce(
        (total, app) => total + Number(app.days || 0),
        0
    );
};


// ==========================================
// EMPLOYEE: APPLY FOR LEAVE
// ==========================================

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

        // Get current year
        const { start, end } = getYearRange();

        // Find approved and pending applications
        const existingApplications = await Leave.find({
            employee: req.user._id,
            submittedAt: {
                $gte: start,
                $lt: end
            },
            status: {
                $in: ["Approved", "Pending"]
            }
        });

        // Calculate used and reserved days
        const usedDays = calculateDays(existingApplications);

        const remainingDays = TOTAL_LEAVE_DAYS - usedDays;

        // Check available balance
        if (numberOfDays > remainingDays) {
            return res.status(400).json({
                message: `You have only ${Math.max(0, remainingDays)} leave days available. You cannot apply for ${numberOfDays} days.`,
                remainingDays: Math.max(0, remainingDays)
            });
        }

        // Create application
        const application = await Leave.create({
            employee: req.user._id,
            leaveType,
            days: numberOfDays
        });

        res.status(201).json({
            message: "Leave application submitted successfully!",
            application,
            remainingDays: remainingDays - numberOfDays
        });

    } catch (error) {
        console.error("Leave application error:", error);

        res.status(500).json({
            message: "Could not submit leave application"
        });
    }
});


// ==========================================
// EMPLOYEE: VIEW OWN APPLICATIONS
// ==========================================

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
        console.error("Load applications error:", error);

        res.status(500).json({
            message: "Could not load your applications"
        });
    }
});


// ==========================================
// EMPLOYEE: VIEW LEAVE BALANCE
// ==========================================

router.get("/balance", protect, async (req, res) => {
    try {
        if (req.user.role !== "employee") {
            return res.status(403).json({
                message: "Employee access required"
            });
        }

        const { start, end } = getYearRange();

        const applications = await Leave.find({
            employee: req.user._id,
            submittedAt: {
                $gte: start,
                $lt: end
            },
            status: "Approved"
        });

        const leaveDaysTaken = calculateDays(applications);

        const remainingLeaveDays = Math.max(
            0,
            TOTAL_LEAVE_DAYS - leaveDaysTaken
        );

        res.json({
            totalLeaveDays: TOTAL_LEAVE_DAYS,
            leaveDaysTaken,
            remainingLeaveDays,
            year: new Date().getFullYear()
        });

    } catch (error) {
        console.error("Leave balance error:", error);

        res.status(500).json({
            message: "Could not load leave balance"
        });
    }
});


// ==========================================
// ADMIN: VIEW ALL APPLICATIONS
// ==========================================

router.get("/", protect, adminOnly, async (req, res) => {
    try {
        const applications = await Leave.find()
            .populate("employee", "name email")
            .sort({ submittedAt: -1 });

        res.json(applications);

    } catch (error) {
        console.error("Admin applications error:", error);

        res.status(500).json({
            message: "Could not load applications"
        });
    }
});


// ==========================================
// ADMIN: APPROVE OR REJECT APPLICATION
// ==========================================

router.patch("/:id/status", protect, adminOnly, async (req, res) => {
    try {
        const { status } = req.body;

        if (!["Approved", "Rejected"].includes(status)) {
            return res.status(400).json({
                message: "Invalid application status"
            });
        }

        // Find application
        const application = await Leave.findById(req.params.id);

        if (!application) {
            return res.status(404).json({
                message: "Leave application not found"
            });
        }

        // Check balance before approval
        if (status === "Approved") {

            const { start, end } = getYearRange(
                application.submittedAt
            );

            // Find other approved applications for this employee
            const approvedApplications = await Leave.find({
                employee: application.employee,
                _id: { $ne: application._id },
                submittedAt: {
                    $gte: start,
                    $lt: end
                },
                status: "Approved"
            });

            const alreadyApprovedDays = calculateDays(
                approvedApplications
            );

            const remainingDays =
                TOTAL_LEAVE_DAYS - alreadyApprovedDays;

            if (Number(application.days) > remainingDays) {
                return res.status(400).json({
                    message: `Cannot approve this application. Employee has only ${Math.max(0, remainingDays)} leave days remaining.`,
                    remainingDays: Math.max(0, remainingDays)
                });
            }
        }

        // Update application status
        application.status = status;

        await application.save();

        res.json({
            message: `Application ${status.toLowerCase()} successfully`,
            application
        });

    } catch (error) {
        console.error("Update status error:", error);

        res.status(500).json({
            message: "Could not update application status"
        });
    }
});

module.exports = router;
