import { create, findAll, findById, PostModel } from "../../db/index.js"

export const createPostRepo = (post) => {
    return create({
        data: post,
        model: PostModel
    })
}

export const getAllPostsRepo = () => {
    return findAll({
        select: "title content media author createdAt updatedAt",
        options: {
            lean: true,
            populate: {
                path: "author",
                select: "name profilePicture"
            },
            sort: {
                createdAt: -1
            }
        },
        model: PostModel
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