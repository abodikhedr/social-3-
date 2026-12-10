import { Router } from "express";
import { validation } from "../../common/middleware/validatiov.js";
import { multer_cloud } from "../../common/middleware/multer.cloud.js";
import { multer_Enum, storeEnum } from "../../common/enum/multer.enum.js";
import { authentication } from "../../common/middleware/authentication.js";
import  CS from "./comment.service.js";
import { createCommentSchema } from "./comment.validation.js";

export const commentRouter = Router({mergeParams:true})

commentRouter.post("/",
    authentication,
    multer_cloud({}).array("attachments", 5),
    validation(createCommentSchema),
    CS.createComment

)

commentRouter.post("/:commentId/reply",
    authentication,
    multer_cloud({}).array("attachments", 5),
    validation(createCommentSchema),
    CS.createComment

)





export default commentRouter
