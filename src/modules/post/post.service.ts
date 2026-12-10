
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
import { Types } from "mongoose"
import { randomUUID } from "crypto"
import { PostRepository } from "../../DB/repositories/post.repository.js"
import { string } from "zod"
import { availabilityEnum } from "../../common/enum/availability.enum.js"
import { PostAvailability } from "../../common/utils/post.availability.js"
import { populate } from "dotenv"



export class PostService {
    constructor() { }
    private readonly _userRepo = new UserRepository()
    private readonly _postRepo = new PostRepository()

    private readonly s3Service = new S3Service()
    private readonly _redisService = new RedisService()

    createPost = success_response(async (req: Request, res: Response, next: NextFunction) => {
        const { content, allowComment, availability } = req.body
        let { tags } = req.body
        let fcmTokens: string[] = []
        let mentions: Types.ObjectId[] = []

        if (!tags) {
            tags = []
        }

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
                path: `users/${req.user?.id}/posts/${folderId}`
            }) as string[]
        }
        if (!req.user?._id) {
            throw new AppError("you must be logged in")
        }

        const post = await this._postRepo.create({
            content,
            allowComment,
            availability,
            tags: mentions,
            createdBy: req.user._id,
            attachments: keys,
            folderId,
        })
        if (!post) {
            await this.s3Service.deleteFiles(keys)
            throw new AppError("failer to create post")
        }
        return {
            data: post
        }

    })


    updatePost = success_response(async (req: Request, res: Response, next: NextFunction) => {
        const { removeFiles = [], removeTags = [], tags = [], allowComment, availability, content } = req.body
        const { postId } = req.params
        if (!req.user?._id) {
            throw new AppError("you must be logged in")
        }
        const post = await this._postRepo.findOne({
            filter: {
                _id: postId,
                createdBy: req.user?._id
            }
        })

        if (!post) {
            throw new AppError("post not found")
        }
        if (removeFiles.length) {
            const inValidFiles = removeFiles.filter((file: string) => {
                return !post.attachments.includes(file)
            })
            if (inValidFiles) {
                throw new AppError("some of the files are not found")
            }
            await this.s3Service.deleteFiles(removeFiles)
            post.attachments = post.attachments.filter((key: string) => {
                return !removeFiles.includes(key)
            })
        }

        const updatedTags = new Set(post.tags?.map(id => id.toString()))
        removeTags.forEach((tag: string) => {
            updatedTags.delete(tag)
        });

        let fcmTokens: string[] = []

        if (tags.length) {
            const users = await this._userRepo.find({
                filter: {
                    _id: { $in: tags.map((id: string) => new Types.ObjectId(id)) }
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
                updatedTags.add((user._id as Types.ObjectId).toString())
            }
        }
        post.tags = [...updatedTags].map(id => Types.ObjectId.createFromHexString(id))


        const folderId = post.folderId
        if (req.files?.length) {
            const urls = await this.s3Service.uploadFiles({
                files: req.files as Express.Multer.File[],
                path: `users/${req.user?.id}/posts/${folderId}`
            }) as string[]
            post.attachments.push(...urls)
        }
        if (!req.user?._id) {
            throw new AppError("you must be logged in")
        }
        if (availability != undefined) { post.availability = availability }
        if (allowComment != undefined) { post.allowComment = allowComment }
        if (content != undefined) { post.content = content }


        await post.save()

        return {
            data: post
        }

    })

    getPosts = success_response(async (req: Request, res: Response, next: NextFunction) => {

        const { page = 1, limit = 2 } = req.query as { page: string, limit: string }
        const { data, meta } = await this._postRepo.paginate({
            limit,
            page,
            search: {
                $or: [...PostAvailability(req)],
            },
            populate:[{
                path:"comments",
                match:{commentId:{$exists:false}},
                populate:[{
                    path:"replies"
                }]
            }]
            

        })

        return {
            data,
            meta
        }
    })

    likePost = success_response(async (req: Request, res: Response, next: NextFunction) => {
        let { postId } = req.params

        const post = await this._postRepo.findOne({
            filter: {
                _id: postId
            }
        })

        if (!post) {
            throw new AppError("post doesnt exist")
        }

        const isLiked = post.likes?.some((id) => id.toString() === req.user?._id.toString())

        let updateQuery = isLiked ? { $pull: { likes: req.user?._id } } : { $addToSet: { likes: req.user?._id } }

        const data = await this._postRepo.findOneAndUpdate({
            filter: {
                _id: postId
            },
            update: updateQuery
        })



        return {
            data: post
        }
    })



}





export default new PostService()