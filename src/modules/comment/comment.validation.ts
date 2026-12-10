import * as z from "zod";
import { genderEnum } from "../../common/enum/user.enum.js";
import { AppError } from "../../common/utils/globalErrorHandling.js";
import { generalRules } from "../../common/utils/generalRules.js";
import { allowEnum } from "../../common/enum/allow.enum.js";
import { availabilityEnum, onModelEnum } from "../../common/enum/availability.enum.js";




export const createCommentSchema = {
    body: z.strictObject({
        content: generalRules.content,
        attachments: z.array(generalRules.file).optional(),
        onModel:z.enum(Object.values(onModelEnum)),
        tags: z.array(generalRules.id).optional(),
    }).superRefine((arg, ctx) => {
        if (!arg.content && !arg.attachments?.length) {
            ctx.addIssue({
                code: "custom",
                message: "please add content or attachments",
                path: ["content"]
            })
        }
        if (arg.tags?.length) {
            const uniqueTags=new Set(arg.tags)
            if (uniqueTags.size!==arg.tags.length) {
                ctx.addIssue({
                code: "custom",
                message: "duplicated tags",
                path: ["tags"]
            })
            }
            
        }
    }
    ),
    params:z.strictObject({
        postId:generalRules.id,
        commentId:generalRules.id.optional()
    })
}


export const updateCommentSchema = {
    body: z.strictObject({
        content: generalRules.content.optional(),
        tags: z.array(generalRules.id).optional(),
        allowComment: generalRules.allowComment.optional(),
        availability: generalRules.availability.optional(),
        removeTags:z.array(generalRules.id).optional(),
        removeFiles:z.array(z.string()).optional()
    }).superRefine((arg, ctx) => {
        if (arg.tags?.length) {
            const uniqueTags=new Set(arg.tags)
            if (uniqueTags.size!==arg.tags.length) {
                ctx.addIssue({
                code: "custom",
                message: "duplicated tags",
                path: ["tags"]
            })
            }
            
        }
    }
    )
}
