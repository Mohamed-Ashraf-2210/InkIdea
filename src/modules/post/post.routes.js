import { Router } from "express"
import { vaildationMiddelware, authentication } from "../../middelware/index.js"
import { createPostSchema, getPostsSchema, postIdSchema, updatePostSchema } from "./post.validation.js"
import {
    createPostController, deletePostController, getAllPostsController,
    getPostByIdController, updatePostController
} from "./post.controller.js"
import { TokenTypeEnum } from "../../common/enums/index.js"
const router = Router()

router.post("/create-post",
    authentication(TokenTypeEnum.ACCESS),
    vaildationMiddelware(createPostSchema),
    createPostController
)

router.get("/",
    vaildationMiddelware(getPostsSchema),
    getAllPostsController
)

router.get(
    "/:postId",
    vaildationMiddelware(postIdSchema, "params"),
    getPostByIdController
)

router.patch(
    "/:postId",
    authentication(),
    vaildationMiddelware(postIdSchema, "params"),
    vaildationMiddelware(updatePostSchema),
    updatePostController
)

router.delete(
    "/:postId",
    authentication(),
    vaildationMiddelware(postIdSchema, "params"),
    deletePostController
)

export default router