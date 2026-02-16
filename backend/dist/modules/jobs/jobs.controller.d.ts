import { JobsService } from './jobs.service';
import { CreateJobDto, FilterJobsDto, UpdateJobDto } from './dto/create-job.dto';
export declare class JobsController {
    private jobsService;
    constructor(jobsService: JobsService);
    createJob(req: any, createJobDto: CreateJobDto): Promise<Omit<import("mongoose").Document<unknown, {}, import("./schemas/job.schema").JobDocument, {}, {}> & import("./schemas/job.schema").Job & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, never>>;
    getApprovedJobs(filters: FilterJobsDto): Promise<{
        jobs: (import("mongoose").Document<unknown, {}, import("./schemas/job.schema").JobDocument, {}, {}> & import("./schemas/job.schema").Job & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        total: number;
    }>;
    getJobsByCompany(companyId: string): Promise<{
        jobs: (import("mongoose").Document<unknown, {}, import("./schemas/job.schema").JobDocument, {}, {}> & import("./schemas/job.schema").Job & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        total: number;
    }>;
    getMyJobs(req: any): Promise<{
        jobs: (import("mongoose").Document<unknown, {}, import("./schemas/job.schema").JobDocument, {}, {}> & import("./schemas/job.schema").Job & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        total: number;
    }>;
    getJobById(id: string): Promise<import("mongoose").Document<unknown, {}, import("./schemas/job.schema").JobDocument, {}, {}> & import("./schemas/job.schema").Job & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    updateJob(id: string, req: any, updateJobDto: UpdateJobDto): Promise<import("mongoose").Document<unknown, {}, import("./schemas/job.schema").JobDocument, {}, {}> & import("./schemas/job.schema").Job & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    deleteJob(id: string, req: any): Promise<(import("mongoose").Document<unknown, {}, import("./schemas/job.schema").JobDocument, {}, {}> & import("./schemas/job.schema").Job & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }) | null>;
    getAllJobs(): Promise<{
        jobs: (import("mongoose").Document<unknown, {}, import("./schemas/job.schema").JobDocument, {}, {}> & import("./schemas/job.schema").Job & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        total: number;
    }>;
}
//# sourceMappingURL=jobs.controller.d.ts.map