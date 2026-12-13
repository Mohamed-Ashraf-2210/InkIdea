import {
    countPostsRepo,
    createPostRepo, getAllPostsRepo,
    getPostByIdForUpdateRepo, getPostByIdRepo, updatePostRepo
} from "./post.repository.js"
import {
    checkEntityIsExist, BadRequestException, ensurePostOwnership,
    NotFoundException
} from "../../common/utils/index.js"

export const createPost = async ({ input, author }) => {
    const post = await createPostRepo({
        ...input,
        author
    })
    return post
}

export const getAllPosts = async ({
    page,
    limit,
    author,
    from,
    to,
    sortBy,
    sortOrder
}) => {
    const filter = {
        deletedAt: null
    }

    if (author) {
        filter.author = author
    }

    if (from || to) {
        filter.createdAt = {}

        if (from) {
            filter.createdAt.$gte = new Date(from)
        }

        if (to) {
            const endDate = new Date(to)
            endDate.setDate(endDate.getDate() + 1)
            filter.createdAt.$lt = endDate
        }
    }

    const sort = {
        [sortBy]: sortOrder === "asc" ? 1 : -1
    }

    const [posts, totalPosts] = await Promise.all([
        getAllPostsRepo({ filter, page, limit, sort }),
        countPostsRepo(filter)
    ])

    const totalPages = Math.ceil(totalPosts / limit)

    return {
        posts,
        pagination: {
            totalPosts,
            totalPages,
            currentPage: page,
            limit,
            hasNextPage: page < totalPages,
            hasPreviousPage: page > 1 && totalPages > 0
        }
    }
}

export const getPostById = async (postId) => {
    const post = await getPostByIdRepo(postId)
    checkEntityIsExist({ entity: post, entityName: "Post" })
    if (post.deletedAt != null) {
        throw NotFoundException({ message: "Post Not Found" })
    }
    return post
}

const getPostAndCheckOwner = async ({ postId, userId }) => {
    const post = await getPostByIdForUpdateRepo(postId)
    checkEntityIsExist({ entity: post, entityName: "Post" })
    ensurePostOwnership({ userId: userId, authorId: post.author })
    return post
}

export const updatePost = async ({ postId, userId, input }) => {
    const post = await getPostAndCheckOwner({ postId, userId })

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
    const post = await getPostAndCheckOwner({ postId, userId })
    if (post.deletedAt != null) {
        throw BadRequestException({ message: "Post is already deleted" })
    }
    return updatePostRepo({
        post,
        updatedData: { deletedAt: new Date() }
    })
}