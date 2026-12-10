"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const helmet_1 = __importDefault(require("helmet"));
const cors_1 = __importDefault(require("cors"));
const express_rate_limit_1 = __importDefault(require("express-rate-limit"));
const config_service_js_1 = require("./config/config.service.js");
const globalErrorHandling_js_1 = require("./common/utils/globalErrorHandling.js");
const connectionDB_js_1 = __importDefault(require("./DB/connectionDB.js"));
const auth_controller_js_1 = require("./modules/auth/auth.controller.js");
const connection_redis_js_1 = __importDefault(require("./DB/connection.redis.js"));
const user_controller_js_1 = require("./modules/user/user.controller.js");
const s3_service_js_1 = require("./common/services/s3.service.js");
const promises_1 = require("stream/promises");
const success_response_js_1 = require("./common/utils/success.response.js");
const post_controller_js_1 = __importDefault(require("./modules/post/post.controller.js"));
const comment_controller_js_1 = __importDefault(require("./modules/comment/comment.controller.js"));
const graphql_1 = require("graphql");
const express_2 = require("graphql-http/lib/use/express");
const app = (0, express_1.default)();
const port = config_service_js_1.PORT;
const limiter = (0, express_rate_limit_1.default)({
    windowMs: 60 * 5 * 1000,
    limit: 30,
    skipSuccessfulRequests: true,
    message: {
        success: false,
        message: "too many requests"
    }
});
const bootstrap = async () => {
    app.use(express_1.default.json(), (0, helmet_1.default)(), (0, cors_1.default)(), limiter);
    await (0, connectionDB_js_1.default)();
    await connection_redis_js_1.default.redisConnection();
    app.get("/", (req, res, next) => {
        res.status(200).json({ message: "haii" });
    });
    const users = [
        { id: 1, name: "ahmed", age: 23, gender: "male" },
        { id: 2, name: "abodi", age: 20, gender: "male" },
        { id: 3, name: "medo", age: 45, gender: "male" },
    ];
    const schema = new graphql_1.GraphQLSchema({
        query: new graphql_1.GraphQLObjectType({
            name: "RootQueryType",
            description: "awawa",
            fields: {
                getUser: {
                    type: new graphql_1.GraphQLObjectType({
                        name: "getUser",
                        fields: {
                            id: { type: graphql_1.GraphQLInt },
                            name: { type: graphql_1.GraphQLString },
                            age: { type: graphql_1.GraphQLInt },
                            gender: { type: graphql_1.GraphQLString }
                        }
                    }),
                    args: {
                        id: { type: graphql_1.GraphQLInt }
                    },
                    description: "this is a method to get used",
                    resolve(parent, args) {
                        const { id } = args;
                        const user = users.find((user) => user.id == id);
                        return user;
                    }
                }
            }
        })
    });
    app.use("/graphql", (0, express_2.createHandler)({ schema: schema }));
    app.use("/auth", auth_controller_js_1.authRouter);
    app.use("/user", user_controller_js_1.userRouter);
    app.use("/post", post_controller_js_1.default);
    app.use("/comment", comment_controller_js_1.default);
    app.get("/upload/signedUrl/*path", (0, success_response_js_1.success_response)(async (req, res, next) => {
        const { path } = req.params;
        const key = path.join("/");
        const url = await new s3_service_js_1.S3Service().getSignedUrl({ Key: key });
        console.log(url);
        return { data: url };
    }));
    app.get("/upload/*path", async (req, res, next) => {
        const { path } = req.params;
        const key = path.join("/");
        const result = await new s3_service_js_1.S3Service().getFile(key);
        const stream = result.Body;
        res.header("Content-type", result.ContentType);
        (0, promises_1.pipeline)(stream, res);
    });
    app.get("/upload", (0, success_response_js_1.success_response)(async (req, res, next) => {
        const { folderName } = req.query;
        const { Contents } = await new s3_service_js_1.S3Service().getFiles(folderName);
        const data = Contents?.map((file) => {
            return { key: file.Key };
        });
        return ({ data });
    }));
    app.get("/delete", (0, success_response_js_1.success_response)(async (req, res, next) => {
        const key = req.query.key;
        const data = await new s3_service_js_1.S3Service().deleteFile(key);
        return ({ data });
    }));
    app.get("/deleteFolder", (0, success_response_js_1.success_response)(async (req, res, next) => {
        const folderName = req.query.folderName;
        const data = await new s3_service_js_1.S3Service().deleteFolder(folderName);
        return ({ data });
    }));
    app.use("{/*demo}", (req, res, next) => {
        throw new globalErrorHandling_js_1.AppError(`url:${req.originalUrl} with method:${req.method} not found`, 404);
    });
    app.use(globalErrorHandling_js_1.GlobalErrorHandler);
    app.listen(port, () => {
        console.log(`app working on port:${port}`);
    });
};
exports.default = bootstrap;
//# sourceMappingURL=app.bootstrap.js.map