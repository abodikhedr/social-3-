import { Request } from "express"
import { availabilityEnum } from "../enum/availability.enum.js"


export const PostAvailability = (req: Request) => {
    return [
        { availability: availabilityEnum.public },
        { availability: availabilityEnum.onlyMe, createdBy: req.user!._id },
        { availability: availabilityEnum.friends, createdBy: { $in: [...(req.user!.friends || []), req.user!._id] } },
        { tags: { $in: [req.user!._id] } }
    ]
}