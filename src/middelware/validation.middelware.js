import { BadRequestException } from "../common/utils/index.js"

export const vaildationMiddelware = (
    schema,
    source = "body"
) => {
    return (req, _res, next) => {
        const { error, value } = schema.validate(req[source], {
            abortEarly: false
        })

        if (error) {
            throw BadRequestException({
                message: "Validation Error",
                extra: error
            })
        }

        req[source] = value

        next()
    }
}