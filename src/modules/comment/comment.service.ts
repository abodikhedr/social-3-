
import { type NextFunction, type Request, type Response } from "express"
import { Iuser } from "../../DB/models/user.model.js"
import { AppError } from "../../common/utils/globalErrorHandling.js"
import { UserRepository } from "../../DB/repositories/user.repository.js"
import { generate_otp, sendEmail } from "../../common/services/sendEmail.js"
import { hash } from "../../common/security/hash.js"
import { eventEmitter } from "../../common/utils/events.js"
import { template } from "../../common/utils/html.template.js"
import { success_response } from "../../common/utils/success.response.js"
import { S3Service } from "../../common/services/s3.service.js"
import { RedisService } from "../../DB/connection.redis.js"
import { HydratedDocument, Types } from "mongoose"
import { randomUUID } from "crypto"
import { PostRepository } from "../../DB/repositories/post.repository.js"
import { string } from "zod"
import { allowEnum } from "../../common/enum/allow.enum.js"
import { Icomment } from "../../DB/models/comment.model.js"
import { Ipost } from "../../DB/models/post.model.js"
import { on } from "cluster"
import { onModelEnum } from "../../common/enum/availability.enum.js"
import { CommentRepository } from "../../DB/repositories/comment.repository.js"
import { PostAvailability } from "../../common/utils/post.availability.js"





export class CommentService {

    constructor() { }
    private readonly _userRepo = new UserRepository()
    private readonly _postRepo = new PostRepository()
    private readonly _commentsRepo = new CommentRepository()


    private readonly s3Service = new S3Service()
    private readonly _redisService = new RedisService()



    createComment = success_response(async (req: Request, res: Response, next: NextFunction) => {


        const { content, tags=[], onModel } = req.body
        const { postId, commentId } = req.params as { postId: string, commentId: string }

        let doc: HydratedDocument<Ipost | Icomment> | null = null
        if (onModel == onModelEnum.comment && commentId) {
            const comment = await this._commentsRepo.findOne({
                filter: {
                    _id: commentId,
                    refId: Types.ObjectId.createFromHexString(postId)
                },
                options: {
                    populate: [
                        {
                            path: "refId",
                            match: {
                                $or: [...PostAvailability(req)],
                                allowComment: allowEnum.allow
                            }
                        }
                    ]
                }
            })
            if (!comment?.refId) {
                throw new AppError("comment not found")
            }
            doc = comment
        }
        else if (onModel == onModelEnum.post && !commentId) {
            const post = await this._postRepo.findOne({
                filter: {
                    _id: postId,
                    $or: [...PostAvailability(req)],
                    allowComment: allowEnum.allow
                }
            })
            if (!post) {
                throw new AppError("post not found")
            }
            doc = post
        }
        else {
            throw new AppError("post not found")
        }


        let fcmTokens: string[] = []
        let mentions: Types.ObjectId[] = []
        if (tags.length) {
            const users = await this._userRepo.find({
                filter: {
                    _id: { $in: tags }
                },
            })
            if (users.length != tags.length) {
                throw new AppError("some ids dont exist")
            }
            for (const user of users) {
                if (String(user._id) === String(req.user?._id)) {
                    throw new AppError("you cant tag yourself");
                }
                const tokens = await this._redisService.getFCMs(user._id as Types.ObjectId)
                fcmTokens.push(...tokens)
                mentions.push(user._id as Types.ObjectId)
            }
        }
        let keys: string[] = []
        const folderId = randomUUID()
        if (req.files?.length) {
            keys = await this.s3Service.uploadFiles({
                files: req.files as Express.Multer.File[],
                path: `users/${req.user?._id}/posts/${doc.folderId}/comments/${folderId}`
            }) as string[]
        }
        if (!req.user?._id) {
            throw new AppError("you must be logged in")
        }
        const comment = await this._commentsRepo.create({
            content,
            tags: mentions,
            createdBy: req.user._id,
            attachments: keys,
            folderId,
            refId:doc._id,
            onModel

        })
        if (!comment) {
            await this.s3Service.deleteFiles(keys)
            throw new AppError("failer to create comment")
        }
        return {
            data: comment
        }
    })

}

export default new CommentService()