import { createPostRepo, getAllPostsRepo, getPostByIdRepo } from "./post.repository.js"
import { NotFoundException } from "../../common/utils/response/index.js"
export const createPost = async ({ input, author }) => {
    const post = await createPostRepo({
        ...input,
        author
    })
    return post
}

export const getAllPosts = async () => {
    const posts = await getAllPostsRepo()
    return posts
}

export const getPostById = async ({ postId }) => {
    const post = await getPostByIdRepo({ postId })
    if (!post) {
        throw NotFoundException({
            message: "Post not found"
        })
    }
    return post
};