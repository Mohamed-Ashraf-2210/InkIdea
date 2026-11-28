import Joi from "joi";
import { MediaTypeEnum } from "../../common/enums/media.enum.js";


const mediaSchema = Joi.object({
    type: Joi
        .string()
        .valid(...Object.values(MediaTypeEnum))
        .required(),
    uri: Joi
        .string()
        .trim()
        .uri()
        .required()
}).unknown(false)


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
}).unknown(false)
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
    });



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
    .unknown(false);


export const postIdSchema = Joi.object({
    postId: Joi
        .string()
        .hex()
        .length(24)
        .required()
}).unknown(false);
