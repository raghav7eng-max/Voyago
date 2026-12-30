const Joi = require("joi");

const reviewSchema = Joi.object({
    comment: Joi.string()
        .trim()
        .max(500)
        .required()
        .messages({
            "string.base": "Comment must be text.",
            "string.empty": "Comment cannot be empty.",
            "string.max": "Comment cannot exceed 500 characters.",
            "any.required": "Comment is required."
        }),

    rating: Joi.number()
        .min(1)
        .max(5)
        .required()
        .messages({
            "number.base": "Rating must be a valid number.",
            "number.min": "Rating must be at least 1.",
            "number.max": "Rating cannot be more than 5.",
            "any.required": "Please provide a rating."
        }),

    created_at: Joi.date()
        .optional()
});

module.exports = reviewSchema;
