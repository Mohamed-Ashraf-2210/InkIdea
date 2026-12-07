import Joi from "joi";
import { MediaTypeEnum } from "../../common/enums/index.js";

const mediaSchema = Joi.object({
    type: Joi
        .string()
        .valid(...Object.values(MediaTypeEnum))
        .required(),

    url: Joi
        .string()
        .trim()
        .uri()
        .required()
})

export const createPostSchema = Joi.object({
    title: Joi
        .string()
        .trim()
        .required()
        .min(1),

    content: Joi
        .string()
        .trim()
        .allow("")
        .optional(),

    media: Joi
        .array()
        .items(mediaSchema)
        .optional()
})
    .custom((value, helpers) => {
        const hasContent = Boolean(value.content?.trim());
        const hasMedia = Boolean(value.media?.length);
        if (!hasContent && !hasMedia) {
            return helpers.error("post.empty");
        }
        return value;
    })
    .messages({
        "post.empty": "Post must contain text or at least one media item."
    })

export const updatePostSchema = Joi.object({
    title: Joi
        .string()
        .trim()
        .min(1)
        .optional(),

    content: Joi
        .string()
        .trim()
        .allow("")
        .optional(),

    media: Joi
        .array()
        .items(mediaSchema)
        .optional()
}).min(1)

export const postIdSchema = Joi.object({
    postId: Joi
        .string()
        .hex()
        .length(24)
        .required()
})

export const getPostsSchema = Joi.object({
    page: Joi.number()
        .integer()
        .min(1)
        .default(1),

    limit: Joi.number()
        .integer()
        .min(1)
        .max(100)
        .default(10),

    author: Joi.string()
        .hex()
        .length(24)
        .optional(),

    from: Joi.date()
        .iso()
        .optional(),

    to: Joi.date()
        .iso()
        .min(Joi.ref("from"))
        .optional(),

    sortBy: Joi.string()
        .valid("createdAt", "updatedAt", "title")
        .default("createdAt"),

    sortOrder: Joi.string()
        .valid("asc", "desc")
        .default("desc")
})