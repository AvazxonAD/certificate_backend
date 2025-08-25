const { Controller } = require("./controller");
const { INTSalarySchema } = require("./schema");
const { validator } = require("../../middleware/validator");

const { Router } = require("express");
const router = Router();

router.post("/by-pnfl", validator(Controller.getSalary, INTSalarySchema.getSalary()));

module.exports = router;
