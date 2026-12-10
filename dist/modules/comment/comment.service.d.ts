import { type NextFunction, type Request, type Response } from "express";
export declare class CommentService {
    constructor();
    private readonly _userRepo;
    private readonly _postRepo;
    private readonly _commentsRepo;
    private readonly s3Service;
    private readonly _redisService;
    createComment: (req: Request, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>> | undefined>;
}
declare const _default: CommentService;
export default _default;
//# sourceMappingURL=comment.service.d.ts.map