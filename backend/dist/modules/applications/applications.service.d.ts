import { Model } from 'mongoose';
import { Application, ApplicationDocument } from './schemas/application.schema';
import { JobDocument } from '../jobs/schemas/job.schema';
import { CompanyDocument } from '../companies/schemas/company.schema';
import { UserDocument } from '../users/schemas/user.schema';
import { CreateApplicationDto, UpdateApplicationStatusDto } from './dto/create-application.dto';
import { EmailService } from '../../common/services/email.service';
import { S3Service } from '../../common/services/s3.service';
export declare class ApplicationsService {
    private applicationModel;
    private jobModel;
    private companyModel;
    private userModel;
    private emailService;
    private s3Service;
    constructor(applicationModel: Model<ApplicationDocument>, jobModel: Model<JobDocument>, companyModel: Model<CompanyDocument>, userModel: Model<UserDocument>, emailService: EmailService, s3Service: S3Service);
    applyToJob(userId: string, createApplicationDto: CreateApplicationDto, cvFile: any): Promise<Omit<import("mongoose").Document<unknown, {}, ApplicationDocument, {}, {}> & Application & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, never>>;
    getApplicationsByUser(userId: string, skip?: number, limit?: number): Promise<{
        applications: (import("mongoose").Document<unknown, {}, ApplicationDocument, {}, {}> & Application & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        total: number;
    }>;
    getApplicationsByJob(jobId: string, companyId: string): Promise<(import("mongoose").Document<unknown, {}, ApplicationDocument, {}, {}> & Application & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    getApplicationsByCompany(companyId: string, skip?: number, limit?: number): Promise<{
        applications: (import("mongoose").Document<unknown, {}, ApplicationDocument, {}, {}> & Application & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        total: number;
    }>;
    getApplicationById(id: string): Promise<import("mongoose").Document<unknown, {}, ApplicationDocument, {}, {}> & Application & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    updateApplicationStatus(id: string, companyId: string, updateApplicationStatusDto: UpdateApplicationStatusDto): Promise<(import("mongoose").Document<unknown, {}, ApplicationDocument, {}, {}> & Application & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }) | null>;
    getApplicationStats(companyId: string): Promise<{
        total: number;
        submitted: number;
        reviewed: number;
        accepted: number;
        rejected: number;
    }>;
    getCvDownloadUrl(applicationId: string, companyId: string): Promise<string>;
    withdrawApplication(id: string, userId: string): Promise<(import("mongoose").Document<unknown, {}, ApplicationDocument, {}, {}> & Application & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }) | null>;
    markAsViewed(id: string, companyId: string): Promise<(import("mongoose").Document<unknown, {}, ApplicationDocument, {}, {}> & Application & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }) | null>;
}
//# sourceMappingURL=applications.service.d.ts.map