import mongoose, { HydratedDocument, mongo, Types } from "mongoose"
import { genderEnum, providerEnum, roleEnum } from "../../common/enum/user.enum.js"
import { hash } from "../../common/security/hash.js"
import { sendEmail } from "../../common/services/sendEmail.js"
import { template } from "../../common/utils/html.template.js"
import { boolean } from "zod"
import { allowEnum } from "../../common/enum/allow.enum.js"
import { availabilityEnum } from "../../common/enum/availability.enum.js"


export interface Ipost {
    content: string,
    attachments: string[],
    folderId: string,
    createdBy: Types.ObjectId

    tags?: Types.ObjectId[],
    likes?: Types.ObjectId[],
    allowComment?: allowEnum,
    availability?: availabilityEnum
    friends: Types.ObjectId[]

}

const postSchema = new mongoose.Schema<Ipost>({
    content: { type: String, trim: true, required: function () { return !this.attachments.length } },
    attachments: [String],
    folderId: { type: String, trim: true, required: true },
    createdBy: { type: Types.ObjectId, ref: "User", required: true },
    tags: [{ type: Types.ObjectId, ref: "User" }],
    likes: [{ type: Types.ObjectId, ref: "User" }],
    allowComment: { type: String, enum: allowEnum, default: allowEnum.allow },
    availability: { type: String, enum: availabilityEnum, default: availabilityEnum.public },

}, {
    timestamps: true,
    strictQuery: true,
    toJSON:{virtuals:true},
    toObject:{virtuals:true}
})
postSchema.virtual("comments",{
    ref:"Comment",
    localField:"_id",
    foreignField:"postId"
})

const postModel = mongoose.models.Post || mongoose.model<Ipost>("Post", postSchema)


export default postModel