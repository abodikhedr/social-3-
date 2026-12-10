import mongoose, { Types } from "mongoose";
import { onModelEnum } from "../../common/enum/availability.enum.js";
export interface Icomment {
    content: string;
    attachments: string[];
    folderId: string;
    createdBy: Types.ObjectId;
    onModel: onModelEnum;
    tags?: Types.ObjectId[];
    likes?: Types.ObjectId[];
    refId: Types.ObjectId;
}
declare const commentModel: mongoose.Model<any, {}, {}, {}, any, any, any> | mongoose.Model<Icomment, {}, {}, {}, mongoose.Document<unknown, {}, Icomment, {}, mongoose.DefaultSchemaOptions> & Icomment & {
    _id: Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
}, any, Icomment & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>;
export default commentModel;
//# sourceMappingURL=comment.model.d.ts.map