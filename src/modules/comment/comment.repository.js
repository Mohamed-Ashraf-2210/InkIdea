import { create, findAll, findById, findByIdAndUpdate } from "../../db/dp.repository.js"
import { CommentModel } from "../../db/index.js"

export const createCommentRepo = async (comment) => {
    return await create({
        data: comment,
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
        filter: {
            post: postId
        },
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

export const updateCommentRepo = async ({ commentId, data }) => {
    return findByIdAndUpdate({
        id: commentId,
        data: data,
        model: CommentModel,
        options: {
            populate: {
                path: "author",
                select: "name profilePicture"
            },
            lean: true
        }
    })
}


export const deleteCommentRepo = async (commentId) => {
    return findByIdAndUpdate({
        id: commentId,
        data: {
            content: "Comment deleted",
            isDeleted: true
        },
        model: CommentModel,
        options: {
            lean: true
        }
    })
}