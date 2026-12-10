import { ObjectId, ProjectionType, UpdateQuery } from "mongoose";
import { Model, QueryOptions } from "mongoose";
import { QueryFilter } from "mongoose";
export declare abstract class DBRepository<T> {
    readonly model: Model<T>;
    constructor(model: Model<T>);
    create: (data: Partial<T>) => Promise<import("mongoose").IfAny<T, any, import("mongoose").Document<unknown, {}, T, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").Require_id<T> & {
        __v: number;
    } & import("mongoose").AddDefaultId<T, {}, import("mongoose").DefaultSchemaOptions>>[]>;
    findOne: ({ filter, options, projection }: {
        filter: QueryFilter<T>;
        options?: QueryOptions<T>;
        projection?: ProjectionType<T>;
    }) => Promise<import("mongoose").IfAny<T, any, import("mongoose").Document<unknown, {}, T, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").Require_id<T> & {
        __v: number;
    } & import("mongoose").AddDefaultId<T, {}, import("mongoose").DefaultSchemaOptions>> | null>;
    deleteOne: ({ filter }: {
        filter: QueryFilter<T>;
    }) => Promise<import("mongodb").DeleteResult>;
    find: ({ filter, projection, options }: {
        filter: QueryFilter<T>;
        options?: QueryOptions<T>;
        projection?: ProjectionType<T>;
    }) => Promise<import("mongoose").IfAny<T, any, import("mongoose").Document<unknown, {}, T, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").Require_id<T> & {
        __v: number;
    } & import("mongoose").AddDefaultId<T, {}, import("mongoose").DefaultSchemaOptions>>[]>;
    paginate: ({ page, limit, populate, sort, search }: {
        page?: number | string;
        limit?: number | string;
        populate?: any;
        sort?: any;
        search?: QueryFilter<T>;
    }) => Promise<{
        meta: {
            currentPage: number;
            totalPages: number;
            totalDoc: number;
            limit: number;
        };
        data: import("mongoose").IfAny<T, any, import("mongoose").Document<unknown, {}, T, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").Require_id<T> & {
            __v: number;
        } & import("mongoose").AddDefaultId<T, {}, import("mongoose").DefaultSchemaOptions>>[];
    }>;
    findById: ({ id, options }: {
        id: ObjectId;
        options?: QueryOptions<T>;
    }) => Promise<import("mongoose").IfAny<T, any, import("mongoose").Document<unknown, {}, T, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").Require_id<T> & {
        __v: number;
    } & import("mongoose").AddDefaultId<T, {}, import("mongoose").DefaultSchemaOptions>> | null>;
    findByIdAndUpdate: ({ id, update, options }: {
        id: ObjectId;
        options: QueryOptions<T>;
        update: UpdateQuery<T>;
    }) => Promise<import("mongoose").IfAny<T, any, import("mongoose").Document<unknown, {}, T, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").Require_id<T> & {
        __v: number;
    } & import("mongoose").AddDefaultId<T, {}, import("mongoose").DefaultSchemaOptions>> | null>;
    findOneAndUpdate: ({ filter, update, options }: {
        filter: QueryFilter<T>;
        options?: QueryOptions<T>;
        update: UpdateQuery<T>;
    }) => Promise<import("mongoose").IfAny<T, any, import("mongoose").Document<unknown, {}, T, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").Require_id<T> & {
        __v: number;
    } & import("mongoose").AddDefaultId<T, {}, import("mongoose").DefaultSchemaOptions>> | null>;
    findOneAndDelete: ({ filter }: {
        filter: QueryFilter<T>;
    }) => Promise<import("mongoose").IfAny<T, any, import("mongoose").Document<unknown, {}, T, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").Require_id<T> & {
        __v: number;
    } & import("mongoose").AddDefaultId<T, {}, import("mongoose").DefaultSchemaOptions>> | null>;
}
//# sourceMappingURL=db.repository.d.ts.map