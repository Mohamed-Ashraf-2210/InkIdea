import { generateDecryption } from "../../common/utils/index.js"


export const profile = (user) => {
    user.phone = generateDecryption(user.phone)
    return user
}

export const profileImage = async (file, user) => {
    user.profilePicture = file.finalPath
    await user.save
    return user
}