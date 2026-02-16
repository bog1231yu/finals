import { Injectable } from '@nestjs/common';
import * as AWS from 'aws-sdk';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class S3Service {
  private s3: AWS.S3;

  constructor() {
    this.s3 = new AWS.S3({
      accessKeyId: process.env.AWS_ACCESS_KEY_ID,
      secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
      region: process.env.AWS_REGION,
    });
  }

  async uploadFile(file: any, folder: string): Promise<string> {
    const key = `${folder}/${uuidv4()}-${file.originalname}`;

    const params: any = {
      Bucket: process.env.AWS_S3_BUCKET || 'default-bucket',
      Key: key,
      Body: file.buffer,
      ContentType: file.mimetype,
    };

    try {
      const result = await this.s3.upload(params).promise();
      return result.Key;
    } catch (error) {
      console.error('S3 upload error:', error);
      throw new Error('Failed to upload file to S3');
    }
  }

  async deleteFile(key: string): Promise<void> {
    const params: any = {
      Bucket: process.env.AWS_S3_BUCKET || 'default-bucket',
      Key: key,
    };

    try {
      await this.s3.deleteObject(params).promise();
    } catch (error) {
      console.error('S3 delete error:', error);
      throw new Error('Failed to delete file from S3');
    }
  }

  async getFileUrl(key: string): Promise<string> {
    return `https://${process.env.AWS_S3_BUCKET || 'default-bucket'}.s3.${process.env.AWS_REGION}.amazonaws.com/${key}`;
  }

  async getDownloadUrl(key: string): Promise<string> {
    const url = await this.s3.getSignedUrlPromise('getObject', {
      Bucket: process.env.AWS_S3_BUCKET || 'default-bucket',
      Key: key,
      Expires: 3600, // 1 hour
    });
    return url;
  }
}
