import { ObjectId, PopulateOptions, ProjectionType, UpdateQuery, } from "mongoose"
import { Model, QueryOptions, } from "mongoose"
import { QueryFilter } from "mongoose"
import { DBRepository } from "./db.repository.js"
import userModel, { Iuser } from "../models/user.model.js"
import postModel, { Ipost } from "../models/post.model.js"


export class PostRepository extends DBRepository<Ipost> {
    constructor(public readonly model: Model<Ipost> = postModel) {
        super(model)
    }
  


}