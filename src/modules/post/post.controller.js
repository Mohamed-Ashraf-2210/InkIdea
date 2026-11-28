import { successResponse } from "../../common/utils/index.js"
import { createPost } from "./post.service.js"

export const createPostController = async (req, res) => {
    const post = await createPost({ input: req.body, author: req.user._id })
    return successResponse({ res, message: "Created post successfully", status: 201, data: { post } })
}