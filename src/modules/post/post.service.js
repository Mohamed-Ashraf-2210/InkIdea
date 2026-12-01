import { createPostRepo, deletePostRepo, getAllPostsRepo, getPostByIdForUpdateRepo, getPostByIdRepo, updatePostRepo } from "./post.repository.js"
import { BadRequestException, ForbiddenException, NotFoundException } from "../../common/utils/index.js"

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

const checkPostIsExist = (post) => {
    if (!post) {
        throw NotFoundException({ message: "Post not found" })
    }
}
const checkIfUserIsOwnerThisPost = ({ userId, authorId }) => {
    if (userId !== authorId) {
        throw ForbiddenException({ message: "You are not allowed to modify this post" })
    }
}

export const getPostById = async ({ postId }) => {
    const post = await getPostByIdRepo({ postId })
    checkPostIsExist(post)
    return post
}

const getPostAndCheckOwner = async ({ postId, userId }) => {
    const post = await getPostByIdForUpdateRepo({ postId })
    checkPostIsExist(post)
    checkIfUserIsOwnerThisPost({ userId: String(userId), authorId: String(post.author) })
    return post
}

export const updatePost = async ({ postId, userId, input }) => {
    const post = await getPostAndCheckOwner({
        postId,
        userId
    })

    const updatedData = {
        ...post.toObject(),
        ...input
    }

    const hasContent = Boolean(updatedData.content?.trim())
    const hasMedia = Boolean(updatedData.media?.length)

    if (!hasContent && !hasMedia) {
        throw BadRequestException("Post must contain text or at least one media item");
    }

    return updatePostRepo({
        post,
        data: input
    })
}

export const deletePost = async ({ postId, userId }) => {
    const post = await getPostAndCheckOwner({
        postId,
        userId
    })

    await deletePostRepo(post)

    return post
}