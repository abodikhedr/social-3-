"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DBRepository = void 0;
class DBRepository {
    model;
    constructor(model) {
        this.model = model;
    }
    create = async (data) => {
        return await this.model.create([data]);
    };
    findOne = async ({ filter, options, projection }) => {
        return await this.model.findOne(filter, projection, options);
    };
    deleteOne = async ({ filter }) => {
        return await this.model.deleteOne(filter);
    };
    find = async ({ filter, projection, options = {} }) => {
        const data = this.model.find(filter, projection, options);
        if (options?.limit)
            data.limit(options?.limit);
        if (options?.skip)
            data.skip(options?.skip);
        if (options?.sort)
            data.sort(options?.sort);
        if (options?.populate)
            data.populate(options?.populate);
        return await data.exec();
    };
    paginate = async ({ page = 1, limit = 2, populate, sort, search }) => {
        page = Number(page) || 1;
        limit = Number(limit) || 2;
        if (page < 0) {
            page = 1;
        }
        if (limit < 0) {
            limit = 2;
        }
        const skip = (page - 1) * limit;
        const [data, totalDoc] = await Promise.all([
            await this.model.find({ ...(search ?? {}) })
                .limit(limit)
                .skip(skip)
                .populate(populate)
                .sort(sort),
            await this.model.countDocuments({ ...(search ?? {}) })
        ]);
        const totalPages = Math.ceil(totalDoc / limit);
        return {
            meta: {
                currentPage: page,
                totalPages,
                totalDoc,
                limit
            },
            data
        };
    };
    findById = async ({ id, options = {} }) => {
        return await this.model.findById(id, options);
    };
    findByIdAndUpdate = async ({ id, update, options = {} }) => {
        return await this.model.findByIdAndUpdate(id, update, { new: true, runValidators: true, ...options });
    };
    findOneAndUpdate = async ({ filter, update, options = {} }) => {
        return await this.model.findOneAndUpdate(filter, update, { new: true, runValidators: true, ...options });
    };
    findOneAndDelete = async ({ filter }) => {
        return await this.model.findOneAndDelete(filter);
    };
}
exports.DBRepository = DBRepository;
//# sourceMappingURL=db.repository.js.map