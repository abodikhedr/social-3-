import { ObjectCannedACL } from "@aws-sdk/client-s3";
import { storeEnum } from "../enum/multer.enum.js";
export declare class S3Service {
    private readonly client;
    constructor();
    uploadFile({ ACL, path, file, store_type }: {
        ACL?: ObjectCannedACL;
        path?: string;
        file: Express.Multer.File;
        store_type?: storeEnum;
    }): Promise<string | undefined>;
    uploadLargeFile({ ACL, path, file, store_type }: {
        ACL?: ObjectCannedACL;
        path?: string;
        file: Express.Multer.File;
        store_type?: storeEnum;
    }): Promise<string | undefined>;
    uploadFiles({ ACL, path, files, store_type, isLarge }: {
        ACL?: ObjectCannedACL;
        path?: string;
        files: Express.Multer.File[];
        store_type?: storeEnum;
        isLarge?: boolean;
    }): Promise<(string | undefined)[]>;
    getFile(Key: string): Promise<import("@aws-sdk/client-s3").GetObjectCommandOutput>;
    getFiles(folderName: string): Promise<import("@aws-sdk/client-s3").ListObjectsCommandOutput>;
    deleteFile(Key: string): Promise<import("@aws-sdk/client-s3").DeleteObjectCommandOutput>;
    deleteFiles(Keys: string[]): Promise<import("@aws-sdk/client-s3").DeleteObjectsCommandOutput>;
    deleteFolder(folderName: string): Promise<void>;
    createSignedUrl({ fileName, path, ContentType, expiresIn }: {
        fileName?: string;
        ContentType: string;
        expiresIn?: number;
        path?: string;
    }): Promise<{
        url: string;
        key: string | undefined;
    }>;
    getSignedUrl({ Key, expiresIn }: {
        Key: string;
        expiresIn?: number;
    }): Promise<string>;
}
//# sourceMappingURL=s3.service.d.ts.map