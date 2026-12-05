import { ForbiddenException } from "../response/error.response.js"

export const ensurePostOwnership = ({ userId, authorId }) => {
    if (String(userId) !== String(authorId)) {
        throw ForbiddenException({
            message: "You are not allowed to modify this post"
        })
    }
}