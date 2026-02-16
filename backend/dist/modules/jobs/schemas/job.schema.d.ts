import 'reflect-metadata';
import { Document, Types } from 'mongoose';
export type JobDocument = Job & Document;
export declare enum JobStatus {
    PENDING = "pending",
    APPROVED = "approved",
    REJECTED = "rejected",
    CLOSED = "closed"
}
export declare class Job {
    title: string;
    description: string;
    category: string;
    location: string;
    minSalary?: number;
    maxSalary?: number;
    currency?: string;
    requirements: string[];
    benefits: string[];
    jobType?: string;
    experience?: string;
    company: Types.ObjectId;
    status: JobStatus;
    approvedBy?: Types.ObjectId;
    approvedAt?: Date;
    rejectionReason?: string;
    applicantCount: number;
    isClosed: boolean;
    closedAt?: Date;
    applicationDeadline?: Date;
}
export declare const JobSchema: import("mongoose").Schema<Job, import("mongoose").Model<Job, any, any, any, Document<unknown, any, Job, any, {}> & Job & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Job, Document<unknown, {}, import("mongoose").FlatRecord<Job>, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").FlatRecord<Job> & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>;
//# sourceMappingURL=job.schema.d.ts.map