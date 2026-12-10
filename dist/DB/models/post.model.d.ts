import mongoose, { Types } from "mongoose";
import { allowEnum } from "../../common/enum/allow.enum.js";
import { availabilityEnum } from "../../common/enum/availability.enum.js";
export interface Ipost {
    content: string;
    attachments: string[];
    folderId: string;
    createdBy: Types.ObjectId;
    tags?: Types.ObjectId[];
    likes?: Types.ObjectId[];
    allowComment?: allowEnum;
    availability?: availabilityEnum;
    friends: Types.ObjectId[];
}
declare const postModel: mongoose.Model<any, {}, {}, {}, any, any, any> | mongoose.Model<Ipost, {}, {}, {}, mongoose.Document<unknown, {}, Ipost, {}, mongoose.DefaultSchemaOptions> & Ipost & {
    _id: Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
}, any, Ipost & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>;
export default postModel;
//# sourceMappingURL=post.model.d.ts.map