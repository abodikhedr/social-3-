import { Model } from "mongoose";
import { DBRepository } from "./db.repository.js";
import { Icomment } from "../models/comment.model.js";
export declare class CommentRepository extends DBRepository<Icomment> {
    readonly model: Model<Icomment>;
    constructor(model?: Model<Icomment>);
}
//# sourceMappingURL=comment.repository.d.ts.map