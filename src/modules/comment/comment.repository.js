import { create, findAll, findById } from "../../db/dp.repository.js"
import { CommentModel } from "../../db/index.js"

export const createCommentRepo = async (data) => {
    return await create({
        data,
        model: CommentModel
    })
}

export const getCommentByIdRepo = async (commentId) => {
    return await findById({
        id: commentId,
        model: CommentModel
    })
}

export const getCommentsByPostIdRepo = async (postId) => {
    return findAll({
        id: postId,
        model: CommentModel,
        options: {
            populate: {
                path: "author",
                select: "name profilePicture"
            },
            lean: true,
            sort: { createdAt: 1 }
        }
    })
}