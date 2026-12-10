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
exports.updateCommentSchema = exports.createCommentSchema = void 0;
const z = __importStar(require("zod"));
const generalRules_js_1 = require("../../common/utils/generalRules.js");
const availability_enum_js_1 = require("../../common/enum/availability.enum.js");
exports.createCommentSchema = {
    body: z.strictObject({
        content: generalRules_js_1.generalRules.content,
        attachments: z.array(generalRules_js_1.generalRules.file).optional(),
        onModel: z.enum(Object.values(availability_enum_js_1.onModelEnum)),
        tags: z.array(generalRules_js_1.generalRules.id).optional(),
    }).superRefine((arg, ctx) => {
        if (!arg.content && !arg.attachments?.length) {
            ctx.addIssue({
                code: "custom",
                message: "please add content or attachments",
                path: ["content"]
            });
        }
        if (arg.tags?.length) {
            const uniqueTags = new Set(arg.tags);
            if (uniqueTags.size !== arg.tags.length) {
                ctx.addIssue({
                    code: "custom",
                    message: "duplicated tags",
                    path: ["tags"]
                });
            }
        }
    }),
    params: z.strictObject({
        postId: generalRules_js_1.generalRules.id,
        commentId: generalRules_js_1.generalRules.id.optional()
    })
};
exports.updateCommentSchema = {
    body: z.strictObject({
        content: generalRules_js_1.generalRules.content.optional(),
        tags: z.array(generalRules_js_1.generalRules.id).optional(),
        allowComment: generalRules_js_1.generalRules.allowComment.optional(),
        availability: generalRules_js_1.generalRules.availability.optional(),
        removeTags: z.array(generalRules_js_1.generalRules.id).optional(),
        removeFiles: z.array(z.string()).optional()
    }).superRefine((arg, ctx) => {
        if (arg.tags?.length) {
            const uniqueTags = new Set(arg.tags);
            if (uniqueTags.size !== arg.tags.length) {
                ctx.addIssue({
                    code: "custom",
                    message: "duplicated tags",
                    path: ["tags"]
                });
            }
        }
    })
};
//# sourceMappingURL=comment.validation.js.map