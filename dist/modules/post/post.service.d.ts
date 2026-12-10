import { type NextFunction, type Request, type Response } from "express";
export declare class PostService {
    constructor();
    private readonly _userRepo;
    private readonly _postRepo;
    private readonly s3Service;
    private readonly _redisService;
    createPost: (req: Request, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>> | undefined>;
    updatePost: (req: Request, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>> | undefined>;
    getPosts: (req: Request, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>> | undefined>;
    likePost: (req: Request, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>> | undefined>;
}
declare const _default: PostService;
export default _default;
//# sourceMappingURL=post.service.d.ts.map