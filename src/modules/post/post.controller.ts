import { Router } from "express";
import { validation } from "../../common/middleware/validatiov.js";
import { multer_cloud } from "../../common/middleware/multer.cloud.js";
import { multer_Enum, storeEnum } from "../../common/enum/multer.enum.js";
import { authentication } from "../../common/middleware/authentication.js";
import PS from "./post.service.js";
import { createPostSchema, updatePostSchema } from "./post.validation.js";
import commentRouter from "../comment/comment.controller.js";

export const postRouter = Router()

postRouter.use("/:postId/comments",commentRouter)

postRouter.post("/create",
    authentication,
    multer_cloud({}).array("attachments", 5),
    validation(createPostSchema),
    PS.createPost)


postRouter.post("/update/:postId",
    authentication,
    validation(updatePostSchema),
    PS.updatePost)

postRouter.get("/get_posts/",
    authentication,PS.getPosts
)




export default postRouter

