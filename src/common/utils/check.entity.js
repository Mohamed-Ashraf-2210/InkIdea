import { NotFoundException } from "./response/error.response.js";

export const checkEntityIsExist = ({
    entity,
    entityName = "Entity"
}) => {
    if (!entity) {
        throw NotFoundException({
            message: `${entityName} not found`
        })
    }
}