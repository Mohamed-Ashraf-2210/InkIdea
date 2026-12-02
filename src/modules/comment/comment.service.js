import { BadRequestException, checkEntityIsExist } from "../../common/utils/index.js"
import { getPostByIdRepo } from "../post/post.repository.js"
import {
    createCommentRepo, getCommentByIdRepo,
    getCommentsByPostIdRepo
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

    const data = {
        author: authorId,
        post: postId,
        content: input.content,
        parentComment: parentComment?._id ?? null
    }

    return await createCommentRepo(data)
}


const buildCommentsTree = (comments) => {
    if(!comments) return null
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