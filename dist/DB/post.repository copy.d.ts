import { Model } from "mongoose";
import { DBRepository } from "./db.repository.js";
import { Ipost } from "./models/post.model.js";
export declare class PostRepository extends DBRepository<Ipost> {
    readonly model: Model<Ipost>;
    constructor(model?: Model<Ipost>);
}
//# sourceMappingURL=post.repository%20copy.d.ts.map