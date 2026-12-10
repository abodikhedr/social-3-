import { ObjectId, PopulateOptions, ProjectionType, UpdateQuery, } from "mongoose"
import { Model, QueryOptions, } from "mongoose"
import { QueryFilter } from "mongoose"


export abstract class DBRepository<T> {
    constructor(public readonly model: Model<T>) { }

    create = async (data: Partial<T>) => {
        return await this.model.create([data])
    }
    findOne = async ({ filter, options, projection }: {
        filter: QueryFilter<T>,
        options?: QueryOptions<T>,
        projection?: ProjectionType<T>
    }) => {
        return await this.model.findOne(filter,projection,options)
    }
    deleteOne = async ({ filter }: {
        filter: QueryFilter<T>,
    }) => {
        return await this.model.deleteOne(filter)
    }
    find = async ({ filter, projection, options = {} }: {
        filter: QueryFilter<T>,
        options?: QueryOptions<T>,
        projection?: ProjectionType<T>
    }) => {
        const data = this.model.find(filter, projection, options)
        if (options?.limit) data.limit(options?.limit)
        if (options?.skip) data.skip(options?.skip)
        if (options?.sort) data.sort(options?.sort)
        if (options?.populate) data.populate(options?.populate as PopulateOptions)
        return await data.exec()
    }

    paginate = async ({ page = 1, limit = 2, populate, sort, search }: {
        page?: number | string,
        limit?: number | string,
        populate?: any,
        sort?: any,
        search?: QueryFilter<T>

    }) => {
        page = Number(page) || 1
        limit = Number(limit) || 2

        if (page < 0) {
            page = 1
        }
        if (limit < 0) {
            limit = 2
        }
        const skip = (page - 1) * limit
        const [data,totalDoc] = await Promise.all([
            await this.model.find({ ...(search ?? {}) })
                .limit(limit)
                .skip(skip)
                .populate(populate)
                .sort(sort),
            await this.model.countDocuments({ ...(search ?? {}) })
        ])
        const totalPages=Math.ceil(totalDoc/limit)

        return{
            meta:{
                currentPage:page,
                totalPages,
                totalDoc,
                limit
            },
            data
        }


    }


    findById = async ({ id, options = {} }: {
        id: ObjectId,
        options?: QueryOptions<T>,
    }) => {
        return await this.model.findById(id, options)
    }


    findByIdAndUpdate = async ({ id, update, options = {} }: {
        id: ObjectId,
        options: QueryOptions<T>,
        update: UpdateQuery<T>
    }) => {
        return await this.model.findByIdAndUpdate(id, update, { new: true, runValidators: true, ...options })
    }
    findOneAndUpdate = async ({ filter, update, options = {} }: {
        filter: QueryFilter<T>,
        options?: QueryOptions<T>,
        update: UpdateQuery<T>
    }) => {
        return await this.model.findOneAndUpdate(filter, update, { new: true, runValidators: true, ...options })
    }
    findOneAndDelete = async ({ filter }: {
        filter: QueryFilter<T>,
    }) => {
        return await this.model.findOneAndDelete(filter)
    }

}