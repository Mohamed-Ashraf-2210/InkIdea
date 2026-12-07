import { successResponse } from "../../common/utils/index.js"
import { createPost, deletePost, getAllPosts, getPostById, updatePost } from "./post.service.js"

export const createPostController = async (req, res) => {
    const post = await createPost({ input: req.body, author: req.user._id })
    return successResponse({ res, message: "Created post successfully", status: 201, data: { post } })
}

export const getAllPostsController = async (req, res) => {
    const posts = await getAllPosts({
        page: Number(req.query.page ?? 1),
        limit: Number(req.query.limit ?? 10),
        author: req.query.author,
        from: req.query.from,
        to: req.query.to,
        sortBy: req.query.sortBy ?? "createdAt",
        sortOrder: req.query.sortOrder ?? "desc"
    })
    return successResponse({
        res,
        message: "Posts fetched successfully",
        data: { posts }
    })
}

export const getPostByIdController = async (req, res) => {
    const { postId } = req.params
    const post = await getPostById(postId)
    return successResponse({
        res,
        message: "Post fetched successfully",
        data: { post }
    })
}

export const updatePostController = async (req, res) => {
    const { postId } = req.params

    const post = await updatePost({
        postId,
        userId: req.user._id,
        input: req.body
    })

    return successResponse({
        res,
        message: "Post updated successfully",
        data: { post }
    })
}

export const deletePostController = async (req, res) => {
    const { postId } = req.params;

    await deletePost({
        postId,
        userId: req.user._id
    })

    return successResponse({
        res,
        message: "Post deleted successfully"
    })
}