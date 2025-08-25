const { Controller } = require("./controller");
const { INTCreditSchema } = require("./schema");
const { validator } = require("../../middleware/validator");

const { Router } = require("express");
const router = Router();

router.post("/by-pnfl/formula", validator(Controller.creditFormula, INTCreditSchema.creditFormula()));
router.post("/by-pnfl/history", validator(Controller.getCreditHistory, INTCreditSchema.getCreditHistory()));
router.get("/:filename", Controller.downloadFile);

module.exports = router;
