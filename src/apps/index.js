const express = require("express");
const AuthRoutes = require("./auth");
const INTStaffRoutes = require("./staff/index");
const INTSalaryRoutes = require("./salary/index");
const INTCreditRoutes = require("./credit/index");

const router = express.Router();

// Auth routes
router.use("/auth", AuthRoutes);
router.use("/staff", INTStaffRoutes);
router.use("/salary", INTSalaryRoutes);
router.use("/credit", INTCreditRoutes);

module.exports = router;
