import z from "zod";
import { genderEnum } from "../enum/user.enum.js";
import { allowEnum } from "../enum/allow.enum.js";
import { availabilityEnum } from "../enum/availability.enum.js";
export declare const generalRules: {
    id: z.ZodString;
    fName: z.ZodString;
    lName: z.ZodString;
    email: z.ZodEmail;
    password: z.ZodString;
    age: z.ZodNumber;
    phone: z.ZodString;
    gender: z.ZodEnum<{
        female: genderEnum.female;
        male: genderEnum.male;
    }>;
    content: z.ZodOptional<z.ZodString>;
    allowComment: z.ZodDefault<z.ZodEnum<typeof allowEnum>>;
    availability: z.ZodDefault<z.ZodEnum<typeof availabilityEnum>>;
    otp: z.ZodString;
    token: z.ZodObject<{
        authorization: z.ZodString;
        connection: z.ZodOptional<z.ZodString>;
        "accept-encoding": z.ZodOptional<z.ZodString>;
        accept: z.ZodOptional<z.ZodString>;
        "user-agent": z.ZodOptional<z.ZodString>;
        host: z.ZodOptional<z.ZodString>;
        "content-length": z.ZodOptional<z.ZodString>;
        "postman-token": z.ZodOptional<z.ZodString>;
        "content-type": z.ZodOptional<z.ZodString>;
    }, z.core.$strict>;
    file: z.ZodObject<{
        fieldname: z.ZodString;
        originalname: z.ZodString;
        encoding: z.ZodString;
        mimetype: z.ZodString;
        destination: z.ZodOptional<z.ZodString>;
        filename: z.ZodOptional<z.ZodString>;
        path: z.ZodOptional<z.ZodString>;
        buffer: z.ZodOptional<z.ZodInstanceOf<Buffer<ArrayBufferLike>>>;
        size: z.ZodNumber;
    }, z.core.$strict>;
};
//# sourceMappingURL=generalRules.d.ts.map