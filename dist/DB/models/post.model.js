"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importStar(require("mongoose"));
const allow_enum_js_1 = require("../../common/enum/allow.enum.js");
const availability_enum_js_1 = require("../../common/enum/availability.enum.js");
const postSchema = new mongoose_1.default.Schema({
    content: { type: String, trim: true, required: function () { return !this.attachments.length; } },
    attachments: [String],
    folderId: { type: String, trim: true, required: true },
    createdBy: { type: mongoose_1.Types.ObjectId, ref: "User", required: true },
    tags: [{ type: mongoose_1.Types.ObjectId, ref: "User" }],
    likes: [{ type: mongoose_1.Types.ObjectId, ref: "User" }],
    allowComment: { type: String, enum: allow_enum_js_1.allowEnum, default: allow_enum_js_1.allowEnum.allow },
    availability: { type: String, enum: availability_enum_js_1.availabilityEnum, default: availability_enum_js_1.availabilityEnum.public },
}, {
    timestamps: true,
    strictQuery: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
});
postSchema.virtual("comments", {
    ref: "Comment",
    localField: "_id",
    foreignField: "postId"
});
const postModel = mongoose_1.default.models.Post || mongoose_1.default.model("Post", postSchema);
exports.default = postModel;
//# sourceMappingURL=post.model.js.map