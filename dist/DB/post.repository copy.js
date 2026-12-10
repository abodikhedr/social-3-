"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PostRepository = void 0;
const db_repository_js_1 = require("./db.repository.js");
const post_model_js_1 = __importDefault(require("./models/post.model.js"));
class PostRepository extends db_repository_js_1.DBRepository {
    model;
    constructor(model = post_model_js_1.default) {
        super(model);
        this.model = model;
    }
}
exports.PostRepository = PostRepository;
//# sourceMappingURL=post.repository%20copy.js.map