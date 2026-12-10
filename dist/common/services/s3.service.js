"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.S3Service = void 0;
const client_s3_1 = require("@aws-sdk/client-s3");
const s3_request_presigner_1 = require("@aws-sdk/s3-request-presigner");
const node_crypto_1 = require("node:crypto");
const config_service_js_1 = require("../../config/config.service.js");
const multer_enum_js_1 = require("../enum/multer.enum.js");
const node_fs_1 = require("node:fs");
const lib_storage_1 = require("@aws-sdk/lib-storage");
class S3Service {
    client;
    constructor() {
        this.client = new client_s3_1.S3Client({
            region: config_service_js_1.AWS_REGION,
            credentials: {
                secretAccessKey: config_service_js_1.AWS_SECRET_ACCESS_KEY,
                accessKeyId: config_service_js_1.AWS_ACCESS_KEY
            }
        });
    }
    async uploadFile({ ACL = client_s3_1.ObjectCannedACL.private, path = "General", file, store_type = multer_enum_js_1.storeEnum.memory }) {
        const commend = new client_s3_1.PutObjectCommand({
            Bucket: config_service_js_1.AWS_BUCKET_NAME,
            ACL,
            Key: `social_media_app/${path}/${(0, node_crypto_1.randomUUID)()}__${file.originalname}`,
            Body: store_type === multer_enum_js_1.storeEnum.memory ? file.buffer : (0, node_fs_1.createReadStream)(file.path),
            ContentType: file.mimetype
        });
        await this.client.send(commend);
        return commend.input.Key;
    }
    async uploadLargeFile({ ACL = client_s3_1.ObjectCannedACL.private, path = "General", file, store_type = multer_enum_js_1.storeEnum.disk }) {
        const commend = new lib_storage_1.Upload({
            client: this.client,
            params: {
                Bucket: config_service_js_1.AWS_BUCKET_NAME,
                ACL,
                Key: `social_media_app/${path}/${(0, node_crypto_1.randomUUID)()}__${file.originalname}`,
                Body: store_type === multer_enum_js_1.storeEnum.memory ? file.buffer : (0, node_fs_1.createReadStream)(file.path),
                ContentType: file.mimetype
            }
        });
        const result = await commend.done();
        return result.Key;
    }
    async uploadFiles({ ACL = client_s3_1.ObjectCannedACL.private, path = "General", files, store_type = multer_enum_js_1.storeEnum.memory, isLarge = false }) {
        let keys;
        if (isLarge) {
            keys = await Promise.all(files.map((file) => {
                return this.uploadLargeFile({ file, path, store_type, ACL });
            }));
        }
        else {
            keys = await Promise.all(files.map((file) => {
                return this.uploadFile({ file, path, store_type, ACL });
            }));
        }
        return keys;
    }
    async getFile(Key) {
        const commend = new client_s3_1.GetObjectCommand({
            Bucket: config_service_js_1.AWS_BUCKET_NAME,
            Key
        });
        return await this.client.send(commend);
    }
    async getFiles(folderName) {
        const commend = new client_s3_1.ListObjectsCommand({
            Bucket: config_service_js_1.AWS_BUCKET_NAME,
            Prefix: `social_media_app/${folderName}`
        });
        return await this.client.send(commend);
    }
    async deleteFile(Key) {
        const commend = new client_s3_1.DeleteObjectCommand({
            Bucket: config_service_js_1.AWS_BUCKET_NAME,
            Key
        });
        return await this.client.send(commend);
    }
    async deleteFiles(Keys) {
        const mappedKeys = Keys.map((k) => {
            return { Key: k };
        });
        const commend = new client_s3_1.DeleteObjectsCommand({
            Bucket: config_service_js_1.AWS_BUCKET_NAME,
            Delete: {
                Objects: mappedKeys
            }
        });
        return await this.client.send(commend);
    }
    async deleteFolder(folderName) {
        const { Contents } = await this.getFiles(folderName);
        const data = Contents?.map((file) => {
            return file.Key;
        });
        const deleted = await this.deleteFiles(data);
    }
    async createSignedUrl({ fileName, path = "General", ContentType, expiresIn = 60 }) {
        const commend = new client_s3_1.PutObjectCommand({
            Bucket: config_service_js_1.AWS_BUCKET_NAME,
            Key: `social_media_app/${path}/${(0, node_crypto_1.randomUUID)()}__${fileName}`,
            ContentType
        });
        const url = await (0, s3_request_presigner_1.getSignedUrl)(this.client, commend, { expiresIn });
        return { url, key: commend.input.Key };
    }
    async getSignedUrl({ Key, expiresIn = 5 * 60 }) {
        const commend = new client_s3_1.GetObjectCommand({
            Bucket: config_service_js_1.AWS_BUCKET_NAME,
            Key
        });
        const url = await (0, s3_request_presigner_1.getSignedUrl)(this.client, commend, { expiresIn });
        return url;
    }
}
exports.S3Service = S3Service;
//# sourceMappingURL=s3.service.js.map