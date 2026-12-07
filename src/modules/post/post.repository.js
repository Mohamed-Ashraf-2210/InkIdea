import { create, findAll, findById, PostModel } from "../../db/index.js"

export const createPostRepo = (post) => {
    return create({
        data: post,
        model: PostModel
    })
}

export const getAllPostsRepo = async ({
    filter = {},
    page,
    limit,
    sort = { createdAt: -1 }
}) => {
    const skip = (page - 1) * limit

    return await findAll({
        filter,
        select: "title content media author createdAt updatedAt",
        model: PostModel,
        options: {
            lean: true,
            populate: {
                path: "author",
                select: "name profilePicture"
            },
            skip,
            limit,
            sort
        }
    })
}

export const getPostByIdRepo = (postId) => {
    return findById({
        id: postId,
        select: "title content media author createdAt updatedAt",
        options: {
            populate: {
                path: "author",
                select: "name profilePicture"
            }
        },
        model: PostModel
    })
}

export const getPostByIdForUpdateRepo = (postId) => {
    return findById({
        id: postId,
        select: "title content media author",
        model: PostModel
    })
}

export const updatePostRepo = async ({ post, updatedData }) => {
    Object.assign(post, updatedData)
    return post.save()
}

export const deletePostRepo = (post) => {
    return post.deleteOne()
}

export const countPostsRepo = async (filter = {}) => {
    return await PostModel.countDocuments(filter)
}