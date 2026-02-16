export declare class S3Service {
    private s3;
    constructor();
    uploadFile(file: any, folder: string): Promise<string>;
    deleteFile(key: string): Promise<void>;
    getFileUrl(key: string): Promise<string>;
    getDownloadUrl(key: string): Promise<string>;
}
//# sourceMappingURL=s3.service.d.ts.map