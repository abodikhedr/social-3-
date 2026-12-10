
import { DeleteObjectCommand, DeleteObjectsCommand, GetObjectCommand, ListObjectsCommand, ObjectCannedACL, PutObjectCommand, S3Client } from "@aws-sdk/client-s3"
import { getSignedUrl } from "@aws-sdk/s3-request-presigner"
import crypto, { randomUUID } from "node:crypto"
import { get } from "node:http"
import { AWS_ACCESS_KEY, AWS_BUCKET_NAME, AWS_REGION, AWS_SECRET_ACCESS_KEY } from "../../config/config.service.js"
import { storeEnum } from "../enum/multer.enum.js"
import { createReadStream } from "node:fs"
import { Upload } from "@aws-sdk/lib-storage"
import { number, promise } from "zod"
export class S3Service {
    private readonly client: S3Client
    constructor() {
        this.client = new S3Client({
            region: AWS_REGION,
            credentials: {
                secretAccessKey: AWS_SECRET_ACCESS_KEY,
                accessKeyId: AWS_ACCESS_KEY
            }
        })
    }


    async uploadFile({
        ACL = ObjectCannedACL.private,
        path = "General",
        file,
        store_type = storeEnum.memory
    }: {
        ACL?: ObjectCannedACL,
        path?: string
        file: Express.Multer.File,
        store_type?: storeEnum


    }) {
        const commend = new PutObjectCommand({
            Bucket: AWS_BUCKET_NAME,
            ACL,
            Key: `social_media_app/${path}/${randomUUID()}__${file.originalname}`,
            Body: store_type === storeEnum.memory ? file.buffer : createReadStream(file.path),
            ContentType: file.mimetype
        })

        await this.client.send(commend)
        return commend.input.Key
    }

    async uploadLargeFile({
        ACL = ObjectCannedACL.private,
        path = "General",
        file,
        store_type = storeEnum.disk
    }: {
        ACL?: ObjectCannedACL,
        path?: string
        file: Express.Multer.File,
        store_type?: storeEnum
    }) {
        const commend = new Upload({
            client: this.client,
            params: {
                Bucket: AWS_BUCKET_NAME,
                ACL,
                Key: `social_media_app/${path}/${randomUUID()}__${file.originalname}`,
                Body: store_type === storeEnum.memory ? file.buffer : createReadStream(file.path),
                ContentType: file.mimetype

            }
        })

        const result = await commend.done()
        return result.Key
    }

    async uploadFiles({
        ACL = ObjectCannedACL.private,
        path = "General",
        files,
        store_type = storeEnum.memory,
        isLarge = false
    }: {
        ACL?: ObjectCannedACL,
        path?: string
        files: Express.Multer.File[],
        store_type?: storeEnum,
        isLarge?: boolean


    }) {
        let keys
        if (isLarge) {
            keys = await Promise.all(
                files.map((file) => {
                    return this.uploadLargeFile({ file, path, store_type, ACL })
                })
            )
        }
        else {
            keys = await Promise.all(
                files.map((file) => {
                    return this.uploadFile({ file, path, store_type, ACL })
                })
            )
        }
        return keys
    }

    async getFile(Key: string) {
        const commend = new GetObjectCommand({
            Bucket: AWS_BUCKET_NAME,
            Key
        })
        return await this.client.send(commend)
    }
    async getFiles(folderName: string) {
        const commend = new ListObjectsCommand({
            Bucket: AWS_BUCKET_NAME,
            Prefix: `social_media_app/${folderName}`
        })
        return await this.client.send(commend)
    }

    async deleteFile(Key: string) {
        const commend = new DeleteObjectCommand({
            Bucket: AWS_BUCKET_NAME,
            Key
        })
        return await this.client.send(commend)
    }

    async deleteFiles(Keys: string[]) {
        const mappedKeys = Keys.map((k) => {
            return { Key: k }
        })
        const commend = new DeleteObjectsCommand({
            Bucket: AWS_BUCKET_NAME,
            Delete: {
                Objects: mappedKeys
            }
        })
        return await this.client.send(commend)
    }

    async deleteFolder(folderName:string){
        const {Contents}=await this.getFiles(folderName)
        const data=Contents?.map((file)=>{
            return file.Key
        })

        const deleted=await this.deleteFiles(data as string[])

    }

    async createSignedUrl({
        fileName,
        path = "General",
        ContentType,
        expiresIn = 60
    }: {
        fileName?: string,
        ContentType: string,
        expiresIn?: number,
        path?: string
    }) {

        const commend = new PutObjectCommand({
            Bucket: AWS_BUCKET_NAME,
            Key: `social_media_app/${path}/${randomUUID()}__${fileName}`,
            ContentType
        })
        const url = await getSignedUrl(this.client, commend, { expiresIn })
        return { url, key: commend.input.Key }
    }

    async getSignedUrl({ Key, expiresIn = 5 * 60 }: { Key: string, expiresIn?: number }) {
        const commend = new GetObjectCommand({
            Bucket: AWS_BUCKET_NAME,
            Key
        })
        const url = await getSignedUrl(this.client, commend, { expiresIn })
        return url
    }


}
