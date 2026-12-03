import Joi from "joi"

export const createCommentSchema = Joi.object({
    content: Joi.string()
        .trim()
        .min(1)
        .max(1000)
        .required(),
    parentComment: Joi.string()
        .hex()
        .length(24)
        .optional()
})

export const updateCommentSchema = Joi.object({
    content: Joi.string()
        .trim()
        .min(1)
        .max(1000)
        .required()
})