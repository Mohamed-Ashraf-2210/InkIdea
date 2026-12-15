import { NotFoundException } from "../response/error.response.js"


export const ensurePostIsActive = (post) => {
    if (post.deletedAt != null) {
        throw NotFoundException({ message: "Post Not Found" })
    }
}