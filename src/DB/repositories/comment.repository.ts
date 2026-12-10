import { ObjectId, PopulateOptions, ProjectionType, UpdateQuery, } from "mongoose"
import { Model, QueryOptions, } from "mongoose"
import { QueryFilter } from "mongoose"
import { DBRepository } from "./db.repository.js"
import commentModel, { Icomment } from "../models/comment.model.js"



export class CommentRepository extends DBRepository<Icomment> {
    constructor(public readonly model: Model<Icomment> = commentModel) {
        super(model)
    }



}