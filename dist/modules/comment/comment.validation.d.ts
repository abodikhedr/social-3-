import * as z from "zod";
import { allowEnum } from "../../common/enum/allow.enum.js";
import { availabilityEnum, onModelEnum } from "../../common/enum/availability.enum.js";
export declare const createCommentSchema: {
    body: z.ZodObject<{
        content: z.ZodOptional<z.ZodString>;
        attachments: z.ZodOptional<z.ZodArray<z.ZodObject<{
            fieldname: z.ZodString;
            originalname: z.ZodString;
            encoding: z.ZodString;
            mimetype: z.ZodString;
            destination: z.ZodOptional<z.ZodString>;
            filename: z.ZodOptional<z.ZodString>;
            path: z.ZodOptional<z.ZodString>;
            buffer: z.ZodOptional<z.ZodInstanceOf<Buffer<ArrayBufferLike>>>;
            size: z.ZodNumber;
        }, z.core.$strict>>>;
        onModel: z.ZodEnum<{
            Comment: onModelEnum.comment;
            Post: onModelEnum.post;
        }>;
        tags: z.ZodOptional<z.ZodArray<z.ZodString>>;
    }, z.core.$strict>;
    params: z.ZodObject<{
        postId: z.ZodString;
        commentId: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>;
};
export declare const updateCommentSchema: {
    body: z.ZodObject<{
        content: z.ZodOptional<z.ZodOptional<z.ZodString>>;
        tags: z.ZodOptional<z.ZodArray<z.ZodString>>;
        allowComment: z.ZodOptional<z.ZodDefault<z.ZodEnum<typeof allowEnum>>>;
        availability: z.ZodOptional<z.ZodDefault<z.ZodEnum<typeof availabilityEnum>>>;
        removeTags: z.ZodOptional<z.ZodArray<z.ZodString>>;
        removeFiles: z.ZodOptional<z.ZodArray<z.ZodString>>;
    }, z.core.$strict>;
};
//# sourceMappingURL=comment.validation.d.ts.map