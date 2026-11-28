import { Router } from "express";
import { vaildationMiddelware, authentication } from "../../middelware/index.js";
import { createPostSchema } from "./post.validation.js";
import { createPostController } from "./post.controller.js";
import { TokenTypeEnum } from "../../common/enums/index.js";
const router = Router()

router.post("/create-post",
    authentication(TokenTypeEnum.ACCESS),
    vaildationMiddelware(createPostSchema),
    createPostController
)

export default router