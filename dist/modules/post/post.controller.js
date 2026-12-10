"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.postRouter = void 0;
const express_1 = require("express");
const validatiov_js_1 = require("../../common/middleware/validatiov.js");
const multer_cloud_js_1 = require("../../common/middleware/multer.cloud.js");
const authentication_js_1 = require("../../common/middleware/authentication.js");
const post_service_js_1 = __importDefault(require("./post.service.js"));
const post_validation_js_1 = require("./post.validation.js");
const comment_controller_js_1 = __importDefault(require("../comment/comment.controller.js"));
exports.postRouter = (0, express_1.Router)();
exports.postRouter.use("/:postId/comments", comment_controller_js_1.default);
exports.postRouter.post("/create", authentication_js_1.authentication, (0, multer_cloud_js_1.multer_cloud)({}).array("attachments", 5), (0, validatiov_js_1.validation)(post_validation_js_1.createPostSchema), post_service_js_1.default.createPost);
exports.postRouter.post("/update/:postId", authentication_js_1.authentication, (0, validatiov_js_1.validation)(post_validation_js_1.updatePostSchema), post_service_js_1.default.updatePost);
exports.postRouter.get("/get_posts/", authentication_js_1.authentication, post_service_js_1.default.getPosts);
exports.default = exports.postRouter;
//# sourceMappingURL=post.controller.js.map