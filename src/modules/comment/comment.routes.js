import { Router } from "express"
import { authentication, vaildationMiddelware } from "../../middelware/index.js"
import { createCommentSchema } from "./comment.validation.js"
import { createCommentController, getCommentsByPostIdController } from "./comment.controller.js"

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

export default router