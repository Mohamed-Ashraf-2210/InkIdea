import { createPostRepo } from "./post.repository.js"

export const createPost = async ({ input, author }) => {
    const post = await createPostRepo({
        ...input,
        author
    })
    return post
}