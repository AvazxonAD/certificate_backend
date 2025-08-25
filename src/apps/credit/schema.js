const Joi = require("joi");

exports.INTCreditSchema = class {
  static getCreditHistory() {
    return Joi.object({
      body: Joi.object({
        pinpp: Joi.string().required().pattern(/^\d+$/),
      }),
    }).options({ stripUnknown: true });
  }

  static creditFormula() {
    return Joi.object({
      body: Joi.object({
        pinpp: Joi.string().required().pattern(/^\d+$/),
      }),
    }).options({ stripUnknown: true });
  }
};
