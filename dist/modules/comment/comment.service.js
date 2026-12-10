"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommentService = void 0;
const globalErrorHandling_js_1 = require("../../common/utils/globalErrorHandling.js");
const user_repository_js_1 = require("../../DB/repositories/user.repository.js");
const success_response_js_1 = require("../../common/utils/success.response.js");
const s3_service_js_1 = require("../../common/services/s3.service.js");
const connection_redis_js_1 = require("../../DB/connection.redis.js");
const mongoose_1 = require("mongoose");
const crypto_1 = require("crypto");
const post_repository_js_1 = require("../../DB/repositories/post.repository.js");
const allow_enum_js_1 = require("../../common/enum/allow.enum.js");
const availability_enum_js_1 = require("../../common/enum/availability.enum.js");
const comment_repository_js_1 = require("../../DB/repositories/comment.repository.js");
const post_availability_js_1 = require("../../common/utils/post.availability.js");
class CommentService {
    constructor() { }
    _userRepo = new user_repository_js_1.UserRepository();
    _postRepo = new post_repository_js_1.PostRepository();
    _commentsRepo = new comment_repository_js_1.CommentRepository();
    s3Service = new s3_service_js_1.S3Service();
    _redisService = new connection_redis_js_1.RedisService();
    createComment = (0, success_response_js_1.success_response)(async (req, res, next) => {
        const { content, tags = [], onModel } = req.body;
        const { postId, commentId } = req.params;
        let doc = null;
        if (onModel == availability_enum_js_1.onModelEnum.comment && commentId) {
            const comment = await this._commentsRepo.findOne({
                filter: {
                    _id: commentId,
                    refId: mongoose_1.Types.ObjectId.createFromHexString(postId)
                },
                options: {
                    populate: [
                        {
                            path: "refId",
                            match: {
                                $or: [...(0, post_availability_js_1.PostAvailability)(req)],
                                allowComment: allow_enum_js_1.allowEnum.allow
                            }
                        }
                    ]
                }
            });
            if (!comment?.refId) {
                throw new globalErrorHandling_js_1.AppError("comment not found");
            }
            doc = comment;
        }
        else if (onModel == availability_enum_js_1.onModelEnum.post && !commentId) {
            const post = await this._postRepo.findOne({
                filter: {
                    _id: postId,
                    $or: [...(0, post_availability_js_1.PostAvailability)(req)],
                    allowComment: allow_enum_js_1.allowEnum.allow
                }
            });
            if (!post) {
                throw new globalErrorHandling_js_1.AppError("post not found");
            }
            doc = post;
        }
        else {
            throw new globalErrorHandling_js_1.AppError("post not found");
        }
        let fcmTokens = [];
        let mentions = [];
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
                path: `users/${req.user?._id}/posts/${doc.folderId}/comments/${folderId}`
            });
        }
        if (!req.user?._id) {
            throw new globalErrorHandling_js_1.AppError("you must be logged in");
        }
        const comment = await this._commentsRepo.create({
            content,
            tags: mentions,
            createdBy: req.user._id,
            attachments: keys,
            folderId,
            refId: doc._id,
            onModel
        });
        if (!comment) {
            await this.s3Service.deleteFiles(keys);
            throw new globalErrorHandling_js_1.AppError("failer to create comment");
        }
        return {
            data: comment
        };
    });
}
exports.CommentService = CommentService;
exports.default = new CommentService();
//# sourceMappingURL=comment.service.js.map