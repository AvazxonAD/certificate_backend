const Joi = require('joi');

class AuthSchema {
  static loginSchema() {
    return Joi.object({
      body: Joi.object({
        username: Joi.string().min(3).max(50).required().messages({
          'string.min': 'Username kamida 3 ta belgi bo\'lishi kerak',
          'string.max': 'Username 50 ta belgidan oshmasligi kerak',
          'any.required': 'Username majburiy maydon'
        }),
        password: Joi.string().min(1).max(255).required().messages({
          'string.min': 'Parol bo\'sh bo\'lmasligi kerak',
          'any.required': 'Parol majburiy maydon'
        })
      })
    }).options({ stripUnknown: true });
  }

  static registerSchema() {
    return Joi.object({
      body: Joi.object({
        username: Joi.string().min(3).max(50).required().messages({
          'string.min': 'Username kamida 3 ta belgi bo\'lishi kerak',
          'string.max': 'Username 50 ta belgidan oshmasligi kerak',
          'any.required': 'Username majburiy maydon'
        }),
        password: Joi.string().min(3).max(255).required().messages({
          'string.min': 'Parol kamida 3 ta belgi bo\'lishi kerak',
          'any.required': 'Parol majburiy maydon'
        }),
        fio: Joi.string().min(2).max(100).required().messages({
          'string.min': 'FIO kamida 2 ta belgi bo\'lishi kerak',
          'string.max': 'FIO 100 ta belgidan oshmasligi kerak',
          'any.required': 'FIO majburiy maydon'
        }),
        is_admin: Joi.boolean().default(false)
      })
    }).options({ stripUnknown: true });
  }

  static updateUserSchema() {
    return Joi.object({
      body: Joi.object({
        username: Joi.string().min(3).max(50).messages({
          'string.min': 'Username kamida 3 ta belgi bo\'lishi kerak',
          'string.max': 'Username 50 ta belgidan oshmasligi kerak'
        }),
        fio: Joi.string().min(2).max(100).messages({
          'string.min': 'FIO kamida 2 ta belgi bo\'lishi kerak',
          'string.max': 'FIO 100 ta belgidan oshmasligi kerak'
        }),
        is_admin: Joi.boolean(),
        is_active: Joi.boolean()
      }),
      params: Joi.object({
        id: Joi.number().integer().min(1).required().messages({
          'number.base': 'ID raqam bo\'lishi kerak',
          'number.integer': 'ID butun son bo\'lishi kerak',
          'number.min': 'ID 1 dan katta bo\'lishi kerak',
          'any.required': 'ID majburiy parametr'
        })
      })
    }).options({ stripUnknown: true });
  }

  static getUsersSchema() {
    return Joi.object({
      query: Joi.object({
        limit: Joi.number().integer().min(1).max(100).default(50),
        offset: Joi.number().integer().min(0).default(0)
      })
    }).options({ stripUnknown: true });
  }

  static getUserByIdSchema() {
    return Joi.object({
      params: Joi.object({
        id: Joi.number().integer().min(1).required().messages({
          'number.base': 'ID raqam bo\'lishi kerak',
          'number.integer': 'ID butun son bo\'lishi kerak',
          'number.min': 'ID 1 dan katta bo\'lishi kerak',
          'any.required': 'ID majburiy parametr'
        })
      })
    }).options({ stripUnknown: true });
  }

  static deleteUserSchema() {
    return Joi.object({
      params: Joi.object({
        id: Joi.number().integer().min(1).required().messages({
          'number.base': 'ID raqam bo\'lishi kerak',
          'number.integer': 'ID butun son bo\'lishi kerak',
          'number.min': 'ID 1 dan katta bo\'lishi kerak',
          'any.required': 'ID majburiy parametr'
        })
      })
    }).options({ stripUnknown: true });
  }
}

module.exports = { AuthSchema };