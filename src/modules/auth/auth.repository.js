import { create, findOne, UserModel } from "../../db/index.js"

export const findUserByEmail = ({ email, select = "" } = {}) => {
    return findOne({
        filter: { email },
        select,
        model: UserModel
    })
}

export const createUser = (data) => {
    return create({
        data,
        model: UserModel
    })
}