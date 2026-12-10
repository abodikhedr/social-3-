import z from "zod"
import { genderEnum } from "../enum/user.enum.js"
import { Types } from "mongoose"
import { allowEnum } from "../enum/allow.enum.js"
import { availabilityEnum } from "../enum/availability.enum.js"
export const generalRules = {
    id: z.string().refine((value) => {
        return Types.ObjectId.isValid(value)
    }, {
        message: "inValid id"
    }),

    fName: z.string().min(2).max(10),
    lName: z.string().min(2).max(10),
    email: z.email(),
    password: z.string(),
    age: z.number().min(18).max(60),
    phone: z.string(),
    gender: z.enum([genderEnum.male, genderEnum.female]),
    
    content:z.string().trim().optional(),
    allowComment: z.enum(allowEnum).default(allowEnum.allow),
    availability: z.enum(availabilityEnum).default(availabilityEnum.public),

    
    otp: z.string().regex(/^[0-9]{6}$/),
    token: z.strictObject({
        authorization: z.string(),
        connection: z.string().optional(),
        "accept-encoding": z.string().optional(),
        accept: z.string().optional(),
        "user-agent": z.string().optional(),
        host: z.string().optional(),
        "content-length": z.string().optional(),
        "postman-token": z.string().optional(),
        "content-type": z.string().optional(),

    }),

    file:z.strictObject({
        fieldname:z.string(),
        originalname:z.string(),
        encoding:z.string(),
        mimetype:z.string(),
        destination:z.string().optional(),
        filename:z.string().optional(),
        path:z.string().optional(),
        buffer:z.instanceof(Buffer).optional(),
        size:z.number()
    })
}