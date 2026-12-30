const Joi = require("joi");

const listingValidationSchema = Joi.object({
  title: Joi.string()
    .trim()
    .min(4) 
    .max(200)
    .required()
    .messages({
      "string.empty": "Title is required.",
      "string.min": "Title must contain a minimum of 4 characters.",
      "string.max": "Title must not exceed 200 characters.",
    }),

  description: Joi.string()
    .trim()
    .min(50)
    .max(500)
    .required()
    .messages({
      "string.empty": "Description is required.",
      "string.min": "Description must be at least 50 characters.",
      "string.max": "Description must not exceed 500 characters.",
    }),

  image: Joi.string()
    .trim()
    .uri()
    .allow("", null)
    .optional()
    .messages({
      "string.uri": "Image must be a valid URL.",
    }),

  price: Joi.number()
    .min(1)
    .required()
    .messages({
      "number.base": "Price must be a valid number.",
      "number.min": "Please enter a valid price.",
      "any.required": "Price is required.",
    }),

  location: Joi.string()
    .trim()
    .required()
    .messages({
      "string.empty": "Location is required.",
    }),

  country: Joi.string()
    .trim()
    .required()
    .messages({
      "string.empty": "Country is required.",
    }),
});

module.exports =listingValidationSchema;
