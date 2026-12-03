import { BadRequestException, checkEntityIsExist } from "../../common/utils/index.js"
import { getPostByIdRepo } from "../post/post.repository.js"
import {
    createCommentRepo, deleteCommentRepo, getCommentByIdRepo,
    getCommentsByPostIdRepo,
    updateCommentRepo
} from "./comment.repository.js"


const checkParentCommentBelongsToPost = ({ postId, commentPostId }) => {
    if (postId !== commentPostId) {
        throw BadRequestException({ message: "Parent comment does not belong to this post" })
    }
}

export const createComment = async ({
    postId,
    authorId,
    input
}) => {
    const post = await getPostByIdRepo({ postId })
    checkEntityIsExist({ entity: post, entityName: "Post" })

    let parentComment = null
    if (input.parentComment) {
        parentComment = await getCommentByIdRepo(input.parentComment)
        checkEntityIsExist({ entity: parentComment, entityName: "Parent comment" })
        checkParentCommentBelongsToPost({
            postId: String(postId),
            commentPostId: String(parentComment.post)
        })
    }
    if (parentComment?.isDeleted) {
        throw BadRequestException({
            message: "Cannot reply to a deleted comment"
        })
    }

    const data = {
        author: authorId,
        post: postId,
        content: input.content,
        parentComment: parentComment?._id ?? null
    }

    return await createCommentRepo(data)
}


const buildCommentsTree = (comments) => {
    if (!comments) return null
    const commentsMap = new Map()

    comments.forEach(comment => {
        commentsMap.set(String(comment._id), {
            ...comment,
            replies: []
        })
    })

    const commentsTree = []

    comments.forEach(comment => {
        const currentComment = commentsMap.get(
            String(comment._id)
        )

        if (comment.parentComment) {
            const parentComment = commentsMap.get(
                String(comment.parentComment)
            )

            if (parentComment) {
                parentComment.replies.push(currentComment)
            }
        } else {
            commentsTree.push(currentComment)
        }
    })

    return commentsTree
}

export const getCommentsByPostId = async ({ postId }) => {
    const post = await getPostByIdRepo({ postId: postId })
    checkEntityIsExist({ entity: post, entityName: "Post" })

    const comments = await getCommentsByPostIdRepo(postId)
    console.log({ comments });
    console.log({ post });

    return buildCommentsTree(comments)
}


export const updateComment = async ({
    commentId,
    userId,
    input
}) => {

    const comment = await getCommentByIdRepo(commentId)

    checkEntityIsExist({ entity: comment, entityName: "Comment" })

    if (comment.isDeleted) {
        throw BadRequestException({
            message: "Cannot update a deleted comment"
        })
    }

    if (String(comment.author) !== String(userId)) {
        throw ForbiddenException({
            message: "You are not allowed to update this comment"
        })
    }

    return await updateCommentRepo({ commentId, data: input })
}


export const deleteComment = async ({ commentId, userId }) => {
    const comment = await getCommentByIdRepo(commentId)

    checkEntityIsExist({ entity: comment, entityName: "Comment" })

    if (comment.isDeleted) {
        throw BadRequestException({
            message: "Comment already deleted"
        })
    }

    if (String(comment.author) !== String(userId)) {
        throw ForbiddenException({
            message: "You are not allowed to delete this comment"
        })
    }

    return await deleteCommentRepo(commentId)
}