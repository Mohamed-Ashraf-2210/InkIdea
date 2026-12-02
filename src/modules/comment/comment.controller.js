import { successResponse } from "../../common/utils/index.js"
import { createComment, getCommentsByPostId } from "./comment.service.js"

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