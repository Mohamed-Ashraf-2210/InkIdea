import {
    createPostRepo, deletePostRepo, getAllPostsRepo,
    getPostByIdForUpdateRepo, getPostByIdRepo, updatePostRepo
} from "./post.repository.js"
import {
    checkEntityIsExist, BadRequestException, ensurePostOwnership
} from "../../common/utils/index.js"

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


export const getPostById = async (postId) => {
    const post = await getPostByIdRepo(postId)
    checkEntityIsExist({ entity: post, entityName: "Post" })
    return post
}

const getPostAndCheckOwner = async ({ postId, userId }) => {
    const post = await getPostByIdForUpdateRepo(postId)
    checkEntityIsExist({ entity: post, entityName: "Post" })
    ensurePostOwnership({ userId: userId, authorId: post.author })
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
        updatedData: input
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