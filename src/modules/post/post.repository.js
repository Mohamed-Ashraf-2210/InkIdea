import { create, PostModel } from "../../db/index.js"

export const createPostRepo = (data) => {
    return create({
        data,
        model: PostModel
    })
}