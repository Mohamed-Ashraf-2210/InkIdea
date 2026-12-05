export const ensureParentCommentBelongsToPost = ({
    postId,
    commentPostId
}) => {
    if (String(postId) !== String(commentPostId)) {
        throw BadRequestException({
            message: "Parent comment does not belong to this post"
        })
    }
}