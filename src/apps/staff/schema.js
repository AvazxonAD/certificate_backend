const Joi = require("joi");

exports.INTStaffSchema = class {
  static getStaff() {
    return Joi.object({
      body: Joi.object({
        pinpp: Joi.string().required().pattern(/^\d+$/),
        birth_date: Joi.string()
          .pattern(/^\d{4}-\d{2}-\d{2}$/)
          .trim()
          .required(),
      }),
    }).options({ stripUnknown: true });
  }
};
