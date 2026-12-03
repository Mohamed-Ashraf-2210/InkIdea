import mongoose from "mongoose";

const commentSchema = new mongoose.Schema({
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    post: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Post",
        required: true
    },
    content: {
        type: String,
        trim: true,
        required: true
    },
    parentComment: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Comment",
        default: null
    },
    isDeleted: {
        type: Boolean,
        default: false
    }
}, {
    collection: "Comments",
    timestamps: true,
    strict: true,
    strictQuery: true
})

commentSchema.index({ post: 1, createdAt: -1 })

export const CommentModel =
    mongoose.models.Comment ||
    mongoose.model("Comment", commentSchema)