import * as z from "zod";
import { allowEnum } from "../../common/enum/allow.enum.js";
import { availabilityEnum } from "../../common/enum/availability.enum.js";
export declare const createPostSchema: {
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
        tags: z.ZodOptional<z.ZodArray<z.ZodString>>;
        allowComment: z.ZodDefault<z.ZodEnum<typeof allowEnum>>;
        availability: z.ZodDefault<z.ZodEnum<typeof availabilityEnum>>;
    }, z.core.$strict>;
};
export declare const updatePostSchema: {
    body: z.ZodObject<{
        content: z.ZodOptional<z.ZodOptional<z.ZodString>>;
        tags: z.ZodOptional<z.ZodArray<z.ZodString>>;
        allowComment: z.ZodOptional<z.ZodDefault<z.ZodEnum<typeof allowEnum>>>;
        availability: z.ZodOptional<z.ZodDefault<z.ZodEnum<typeof availabilityEnum>>>;
        removeTags: z.ZodOptional<z.ZodArray<z.ZodString>>;
        removeFiles: z.ZodOptional<z.ZodArray<z.ZodString>>;
    }, z.core.$strict>;
};
//# sourceMappingURL=post.validation.d.ts.map