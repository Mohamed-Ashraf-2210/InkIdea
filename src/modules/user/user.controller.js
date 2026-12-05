import { profile, profileImage } from "./user.service.js";
import { successResponse } from "../../common/utils/index.js"

export const userProfileController = async (req, res) => {
    const account = profile(req.user)
    return successResponse({ res, data: account })
}

export const uploadFileController = async (req, res, next) => {
    const user = await profileImage(req.file, req.user)
    return successResponse({ res, data: user })
}