"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.commentRouter = void 0;
const express_1 = require("express");
const validatiov_js_1 = require("../../common/middleware/validatiov.js");
const multer_cloud_js_1 = require("../../common/middleware/multer.cloud.js");
const authentication_js_1 = require("../../common/middleware/authentication.js");
const comment_service_js_1 = __importDefault(require("./comment.service.js"));
const comment_validation_js_1 = require("./comment.validation.js");
exports.commentRouter = (0, express_1.Router)({ mergeParams: true });
exports.commentRouter.post("/", authentication_js_1.authentication, (0, multer_cloud_js_1.multer_cloud)({}).array("attachments", 5), (0, validatiov_js_1.validation)(comment_validation_js_1.createCommentSchema), comment_service_js_1.default.createComment);
exports.commentRouter.post("/:commentId/reply", authentication_js_1.authentication, (0, multer_cloud_js_1.multer_cloud)({}).array("attachments", 5), (0, validatiov_js_1.validation)(comment_validation_js_1.createCommentSchema), comment_service_js_1.default.createComment);
exports.default = exports.commentRouter;
//# sourceMappingURL=comment.controller.js.map