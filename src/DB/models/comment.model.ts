import mongoose, { HydratedDocument, mongo, Types } from "mongoose"
import { genderEnum, providerEnum, roleEnum } from "../../common/enum/user.enum.js"
import { hash } from "../../common/security/hash.js"
import { sendEmail } from "../../common/services/sendEmail.js"
import { template } from "../../common/utils/html.template.js"
import { boolean } from "zod"
import { allowEnum } from "../../common/enum/allow.enum.js"
import { availabilityEnum, onModelEnum } from "../../common/enum/availability.enum.js"
import { Type } from "@aws-sdk/client-s3"


export interface Icomment {
    content: string,
    attachments: string[],
    folderId: string,
    createdBy: Types.ObjectId
    onModel:onModelEnum
    tags?: Types.ObjectId[],
    likes?: Types.ObjectId[],
    refId:Types.ObjectId,

}

const commentSchema = new mongoose.Schema<Icomment>({
    content: { type: String, trim: true, required: function () { return !this.attachments.length } },
    attachments: [String],
    folderId: { type: String, trim: true, required: true },
    createdBy: { type: Types.ObjectId, ref: "User", required: true },
    tags: [{ type: Types.ObjectId, ref: "User" }],
    likes: [{ type: Types.ObjectId, ref: "User" }],
    onModel:{type:String,enum:Object.values(onModelEnum),required:true},
    refId:{type:Types.ObjectId,refPath:"onModel"},

}, {
    timestamps: true,
    strictQuery: true,
    toJSON:{virtuals:true},
    toObject:{virtuals:true}
})
commentSchema.virtual("replies",{
    ref:"Comment",
    localField:"_id",
    foreignField:"commentId"
})

const commentModel = mongoose.models.Comment || mongoose.model<Icomment>("Comment", commentSchema)


export default commentModel