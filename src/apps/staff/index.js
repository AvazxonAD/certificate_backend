const { Controller } = require("./controller");
const { INTStaffSchema } = require("./schema");
const { validator } = require("../../middleware/validator");

const { Router } = require("express");
const router = Router();

router.post("/by-pnfl", validator(Controller.getStaff, INTStaffSchema.getStaff()));

module.exports = router;
