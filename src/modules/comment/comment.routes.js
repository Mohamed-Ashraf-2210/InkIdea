import { Router } from "express"
import { authentication, vaildationMiddelware } from "../../middelware/index.js"
import { createCommentSchema, updateCommentSchema } from "./comment.validation.js"
import { createCommentController, deleteCommentController, getCommentsByPostIdController, updateCommentController } from "./comment.controller.js"

const router = Router()

router.post(
    "/posts/:postId/comments",
    authentication(),
    vaildationMiddelware(createCommentSchema),
    createCommentController
)
router.get(
    "/:postId/comments",
    getCommentsByPostIdController
)
router.patch(
    "/:commentId",
    authentication(),
    vaildationMiddelware(updateCommentSchema),
    updateCommentController
)
router.delete(
    "/:commentId",
    authentication(),
    deleteCommentController
)
export default router