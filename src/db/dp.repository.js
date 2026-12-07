const validateModel = (model) => {
    if (!model) {
        throw new Error("Model is required")
    }
}

export const findOne = ({
    filter = {},
    select = "",
    options = {},
    model
} = {}) => {
    validateModel(model)
    const query = model.findOne(filter).select(select)
    if (options?.lean) {
        query.lean(options.lean)
    }
    if (options?.populate) {
        query.populate(options.populate)
    }
    return query.exec()
}

export const findById = ({
    id,
    select = "",
    options = {},
    model
} = {}) => {
    validateModel(model)
    const query = model.findById(id).select(select)
    if (options?.lean) {
        query.lean(options.lean)
    }
    if (options?.populate) {
        query.populate(options.populate)
    }
    return query.exec()
}

export const findAll = ({
    filter = {},
    select = "",
    options = {},
    model
} = {}) => {
    validateModel(model)
    let query = model.find(filter).select(select)
    if (options?.lean) {
        query.lean(options.lean)
    }
    if (options?.populate) {
        query.populate(options.populate)
    }
    if (options?.skip !== undefined) {
        query = query.skip(options.skip)
    }
    if (options?.limit !== undefined) {
        query = query.limit(options.limit)
    }
    if (options?.sort) {
        query.sort(options.sort);
    }
    return query.exec()
}


export const create = ({
    data,
    model
} = {}) => {
    validateModel(model)
    if (!data) {
        throw new Error("Data is required")
    }
    return model.create(data)
}

export const findByIdAndUpdate = ({
    id,
    data = {},
    select = "",
    options = {},
    model
} = {}) => {
    validateModel(model)
    const query = model.findByIdAndUpdate(id, data, {
        new: true,
        runValidators: true,
        ...options
    }).select(select)
    if (options?.lean) {
        query.lean(options.lean)
    }
    if (options?.populate) {
        query.populate(options.populate)
    }
    if (options?.sort) {
        query.sort(options.sort);
    }
    return query.exec()
}