import { Request } from "express";
import { availabilityEnum } from "../enum/availability.enum.js";
export declare const PostAvailability: (req: Request) => ({
    availability: availabilityEnum;
    createdBy?: never;
    tags?: never;
} | {
    availability: availabilityEnum;
    createdBy: import("mongoose").Types.ObjectId;
    tags?: never;
} | {
    availability: availabilityEnum;
    createdBy: {
        $in: import("mongoose").Types.ObjectId[];
    };
    tags?: never;
} | {
    availability?: never;
    createdBy?: never;
    tags: {
        $in: import("mongoose").Types.ObjectId[];
    };
})[];
//# sourceMappingURL=post.availability.d.ts.map