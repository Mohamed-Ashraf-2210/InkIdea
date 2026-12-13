import mongoose from "mongoose"
import { MediaTypeEnum } from "../../common/enums/index.js"

const postSchema = new mongoose.Schema({
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    title: {
        type: String,
        required: true,
        trim: true
    },
    content: {
        type: String,
        trim: true
    },
    media: [{
        type: {
            type: String,
            enum: Object.values(MediaTypeEnum),
            default: MediaTypeEnum.IMAGE
        },
        url: {
            type: String,
            trim: true,
            required: true
        }
    }],
    deletedAt: {
        type: Date,
        default: null
    }
}, {
    collection: "Posts",
    timestamps: true,
    strict: true,
    strictQuery: true,
})

export const PostModel =
    mongoose.models.Post ||
    mongoose.model("Post", postSchema)