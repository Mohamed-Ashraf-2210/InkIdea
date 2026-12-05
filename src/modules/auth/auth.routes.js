import { Router } from "express"
import { authentication, vaildationMiddelware } from "../../middelware/index.js"
import { loginSchema, signupSchema } from "./auth.validation.js"
import { loginController, routateTokenController, signupController } from "./auth.controller.js"
import { TokenTypeEnum } from "../../common/enums/index.js"
const router = Router()

router.post("/signup",
    vaildationMiddelware(signupSchema),
    signupController
)
router.post("/login",
    vaildationMiddelware(loginSchema),
    loginController
)
router.get("/rotate-token",
    authentication(TokenTypeEnum.REFRESH),
    routateTokenController
)

export default router