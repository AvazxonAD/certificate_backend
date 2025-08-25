const Joi = require("joi");

exports.INTSalarySchema = class {
  static getSalary() {
    return Joi.object({
      body: Joi.object({
        pinpp: Joi.string().required().pattern(/^\d+$/),
      }),
    }).options({ stripUnknown: true });
  }
};
