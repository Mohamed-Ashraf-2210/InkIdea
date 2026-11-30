import { Router } from "express";
import { vaildationMiddelware, authentication } from "../../middelware/index.js";
import { createPostSchema, postIdSchema } from "./post.validation.js";
import { createPostController, getAllPostsController, getPostByIdController } from "./post.controller.js";
import { TokenTypeEnum } from "../../common/enums/index.js";
const router = Router()

router.post("/create-post",
    authentication(TokenTypeEnum.ACCESS),
    vaildationMiddelware(createPostSchema),
    createPostController
)

router.get("/", getAllPostsController);

router.get(
    "/:postId",
    vaildationMiddelware(postIdSchema),
    getPostByIdController
);

export default router