"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PostService = void 0;
const globalErrorHandling_js_1 = require("../../common/utils/globalErrorHandling.js");
const user_repository_js_1 = require("../../DB/repositories/user.repository.js");
const success_response_js_1 = require("../../common/utils/success.response.js");
const s3_service_js_1 = require("../../common/services/s3.service.js");
const connection_redis_js_1 = require("../../DB/connection.redis.js");
const mongoose_1 = require("mongoose");
const crypto_1 = require("crypto");
const post_repository_js_1 = require("../../DB/repositories/post.repository.js");
const post_availability_js_1 = require("../../common/utils/post.availability.js");
class PostService {
    constructor() { }
    _userRepo = new user_repository_js_1.UserRepository();
    _postRepo = new post_repository_js_1.PostRepository();
    s3Service = new s3_service_js_1.S3Service();
    _redisService = new connection_redis_js_1.RedisService();
    createPost = (0, success_response_js_1.success_response)(async (req, res, next) => {
        const { content, allowComment, availability } = req.body;
        let { tags } = req.body;
        let fcmTokens = [];
        let mentions = [];
        if (!tags) {
            tags = [];
        }
        if (tags.length) {
            const users = await this._userRepo.find({
                filter: {
                    _id: { $in: tags }
                },
            });
            if (users.length != tags.length) {
                throw new globalErrorHandling_js_1.AppError("some ids dont exist");
            }
            for (const user of users) {
                if (String(user._id) === String(req.user?._id)) {
                    throw new globalErrorHandling_js_1.AppError("you cant tag yourself");
                }
                const tokens = await this._redisService.getFCMs(user._id);
                fcmTokens.push(...tokens);
                mentions.push(user._id);
            }
        }
        let keys = [];
        const folderId = (0, crypto_1.randomUUID)();
        if (req.files?.length) {
            keys = await this.s3Service.uploadFiles({
                files: req.files,
                path: `users/${req.user?.id}/posts/${folderId}`
            });
        }
        if (!req.user?._id) {
            throw new globalErrorHandling_js_1.AppError("you must be logged in");
        }
        const post = await this._postRepo.create({
            content,
            allowComment,
            availability,
            tags: mentions,
            createdBy: req.user._id,
            attachments: keys,
            folderId,
        });
        if (!post) {
            await this.s3Service.deleteFiles(keys);
            throw new globalErrorHandling_js_1.AppError("failer to create post");
        }
        return {
            data: post
        };
    });
    updatePost = (0, success_response_js_1.success_response)(async (req, res, next) => {
        const { removeFiles = [], removeTags = [], tags = [], allowComment, availability, content } = req.body;
        const { postId } = req.params;
        if (!req.user?._id) {
            throw new globalErrorHandling_js_1.AppError("you must be logged in");
        }
        const post = await this._postRepo.findOne({
            filter: {
                _id: postId,
                createdBy: req.user?._id
            }
        });
        if (!post) {
            throw new globalErrorHandling_js_1.AppError("post not found");
        }
        if (removeFiles.length) {
            const inValidFiles = removeFiles.filter((file) => {
                return !post.attachments.includes(file);
            });
            if (inValidFiles) {
                throw new globalErrorHandling_js_1.AppError("some of the files are not found");
            }
            await this.s3Service.deleteFiles(removeFiles);
            post.attachments = post.attachments.filter((key) => {
                return !removeFiles.includes(key);
            });
        }
        const updatedTags = new Set(post.tags?.map(id => id.toString()));
        removeTags.forEach((tag) => {
            updatedTags.delete(tag);
        });
        let fcmTokens = [];
        if (tags.length) {
            const users = await this._userRepo.find({
                filter: {
                    _id: { $in: tags.map((id) => new mongoose_1.Types.ObjectId(id)) }
                },
            });
            if (users.length != tags.length) {
                throw new globalErrorHandling_js_1.AppError("some ids dont exist");
            }
            for (const user of users) {
                if (String(user._id) === String(req.user?._id)) {
                    throw new globalErrorHandling_js_1.AppError("you cant tag yourself");
                }
                const tokens = await this._redisService.getFCMs(user._id);
                fcmTokens.push(...tokens);
                updatedTags.add(user._id.toString());
            }
        }
        post.tags = [...updatedTags].map(id => mongoose_1.Types.ObjectId.createFromHexString(id));
        const folderId = post.folderId;
        if (req.files?.length) {
            const urls = await this.s3Service.uploadFiles({
                files: req.files,
                path: `users/${req.user?.id}/posts/${folderId}`
            });
            post.attachments.push(...urls);
        }
        if (!req.user?._id) {
            throw new globalErrorHandling_js_1.AppError("you must be logged in");
        }
        if (availability != undefined) {
            post.availability = availability;
        }
        if (allowComment != undefined) {
            post.allowComment = allowComment;
        }
        if (content != undefined) {
            post.content = content;
        }
        await post.save();
        return {
            data: post
        };
    });
    getPosts = (0, success_response_js_1.success_response)(async (req, res, next) => {
        const { page = 1, limit = 2 } = req.query;
        const { data, meta } = await this._postRepo.paginate({
            limit,
            page,
            search: {
                $or: [...(0, post_availability_js_1.PostAvailability)(req)],
            },
            populate: [{
                    path: "comments",
                    match: { commentId: { $exists: false } },
                    populate: [{
                            path: "replies"
                        }]
                }]
        });
        return {
            data,
            meta
        };
    });
    likePost = (0, success_response_js_1.success_response)(async (req, res, next) => {
        let { postId } = req.params;
        const post = await this._postRepo.findOne({
            filter: {
                _id: postId
            }
        });
        if (!post) {
            throw new globalErrorHandling_js_1.AppError("post doesnt exist");
        }
        const isLiked = post.likes?.some((id) => id.toString() === req.user?._id.toString());
        let updateQuery = isLiked ? { $pull: { likes: req.user?._id } } : { $addToSet: { likes: req.user?._id } };
        const data = await this._postRepo.findOneAndUpdate({
            filter: {
                _id: postId
            },
            update: updateQuery
        });
        return {
            data: post
        };
    });
}
exports.PostService = PostService;
exports.default = new PostService();
//# sourceMappingURL=post.service.js.map