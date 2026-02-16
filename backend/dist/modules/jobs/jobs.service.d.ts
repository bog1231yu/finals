import { Model } from 'mongoose';
import { Job, JobDocument } from './schemas/job.schema';
import { CreateJobDto, UpdateJobDto, FilterJobsDto } from './dto/create-job.dto';
export declare class JobsService {
    private jobModel;
    constructor(jobModel: Model<JobDocument>);
    createJob(companyId: string, createJobDto: CreateJobDto): Promise<Omit<import("mongoose").Document<unknown, {}, JobDocument, {}, {}> & Job & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, never>>;
    findById(id: string): Promise<import("mongoose").Document<unknown, {}, JobDocument, {}, {}> & Job & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    findApprovedJobs(filters?: Partial<FilterJobsDto>): Promise<{
        jobs: (import("mongoose").Document<unknown, {}, JobDocument, {}, {}> & Job & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        total: number;
    }>;
    findJobsByCompany(companyId: string, skip?: number, limit?: number): Promise<{
        jobs: (import("mongoose").Document<unknown, {}, JobDocument, {}, {}> & Job & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        total: number;
    }>;
    findPendingJobs(skip?: number, limit?: number): Promise<{
        jobs: (import("mongoose").Document<unknown, {}, JobDocument, {}, {}> & Job & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        total: number;
    }>;
    updateJob(id: string, companyId: string, updateJobDto: UpdateJobDto): Promise<import("mongoose").Document<unknown, {}, JobDocument, {}, {}> & Job & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    deleteJob(id: string, companyId: string): Promise<(import("mongoose").Document<unknown, {}, JobDocument, {}, {}> & Job & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }) | null>;
    approveJob(id: string, approvedBy: string): Promise<import("mongoose").Document<unknown, {}, JobDocument, {}, {}> & Job & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    rejectJob(id: string, rejectionReason: string): Promise<import("mongoose").Document<unknown, {}, JobDocument, {}, {}> & Job & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    closeJob(id: string): Promise<import("mongoose").Document<unknown, {}, JobDocument, {}, {}> & Job & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    getAllJobs(skip?: number, limit?: number): Promise<{
        jobs: (import("mongoose").Document<unknown, {}, JobDocument, {}, {}> & Job & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        total: number;
    }>;
    increaseApplicantCount(jobId: string): Promise<(import("mongoose").Document<unknown, {}, JobDocument, {}, {}> & Job & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }) | null>;
}
//# sourceMappingURL=jobs.service.d.ts.map