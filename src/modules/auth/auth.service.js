import {
    createLoginCredential, generateEncryption, generateHash,
    verifyPassword, ConflictException, UnauthorizedException
} from "../../common/utils/index.js"
import { createUser, findUserByEmail } from "./auth.repository.js"

export const signup = async (input) => {
    const { name, email, password, phone, gender } = input

    const isEmailExist = await findUserByEmail({ email })
    if (isEmailExist) {
        throw ConflictException({ message: "Email is exist" })
    }

    try {
        const user = await createUser({
            name,
            email,
            password: await generateHash({ plaintext: password }),
            phone: phone ? generateEncryption(phone) : undefined,
            gender
        })
        return user
    } catch (error) {
        if (error.code === 11000) {
            throw ConflictException({ message: "Email is exist" })
        }
        throw error
    }
}

export const login = async (input, issuer) => {
    const { email, password } = input
    const user = await findUserByEmail({ email, select: "+password" })
    if (!user) throw UnauthorizedException({ message: "Invalid Login" })
    const isPasswordMatch = await verifyPassword({ plaintext: password, storedHash: user.password })
    if (!isPasswordMatch) throw UnauthorizedException({ message: "Invalid Login" })
    return createLoginCredential(user, issuer)
}

export const rotateToken = async (user, issuer) => {
    return createLoginCredential(user, issuer)
}