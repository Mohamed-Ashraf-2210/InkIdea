import { successResponse } from "../../common/utils/index.js"
import { createComment, deleteComment, getCommentsByPostId, updateComment } from "./comment.service.js"

export const createCommentController = async (req, res, next) => {
    const comment = await createComment({
        postId: req.params.postId,
        authorId: req.user._id,
        input: req.body
    })

    return successResponse({
        res,
        status: 201,
        message: "Comment created successfully",
        data: { comment }
    })
}
export const getCommentsByPostIdController = async (req, res, next) => {
    const comments = await getCommentsByPostId({
        postId: req.params.postId
    })

    return successResponse({
        res,
        status: 200,
        message: "Comments retrieved successfully",
        data: { comments }
    })
}

export const updateCommentController = async (req, res, next) => {

    const comment = await updateComment({
        commentId: req.params.commentId,
        userId: req.user._id,
        input: req.body
    })

    return successResponse({
        res,
        status: 200,
        message: "Comment updated successfully",
        data: { comment }
    })
}

export const deleteCommentController = async (req, res, next) => {
    const comment = await deleteComment({
        commentId: req.params.commentId,
        userId: req.user._id
    })

    return successResponse({
        res,
        status: 200,
        message: "Comment deleted successfully",
        data: { comment }
    })
}