import { Model } from 'mongoose';
import { UserDocument, UserRole } from '../users/schemas/user.schema';
import { Company, CompanyDocument } from '../companies/schemas/company.schema';
import { Job, JobDocument } from '../jobs/schemas/job.schema';
import { ApplicationDocument } from '../applications/schemas/application.schema';
import { EmailService } from '../../common/services/email.service';
export declare class AdminService {
    private userModel;
    private companyModel;
    private jobModel;
    private applicationModel;
    private emailService;
    constructor(userModel: Model<UserDocument>, companyModel: Model<CompanyDocument>, jobModel: Model<JobDocument>, applicationModel: Model<ApplicationDocument>, emailService: EmailService);
    verifyAdminAccess(userId: string): Promise<boolean>;
    getPendingCompanies(skip?: number, limit?: number): Promise<{
        companies: (import("mongoose").Document<unknown, {}, CompanyDocument, {}, {}> & Company & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        total: number;
    }>;
    approveCompany(companyId: string, adminId: string): Promise<import("mongoose").Document<unknown, {}, CompanyDocument, {}, {}> & Company & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    rejectCompany(companyId: string, rejectionReason: string, adminId: string): Promise<import("mongoose").Document<unknown, {}, CompanyDocument, {}, {}> & Company & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    banCompany(companyId: string, adminId: string): Promise<import("mongoose").Document<unknown, {}, CompanyDocument, {}, {}> & Company & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    getAllCompanies(skip?: number, limit?: number): Promise<{
        companies: (import("mongoose").Document<unknown, {}, CompanyDocument, {}, {}> & Company & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        total: number;
    }>;
    getPendingJobs(skip?: number, limit?: number): Promise<{
        jobs: (import("mongoose").Document<unknown, {}, JobDocument, {}, {}> & Job & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        total: number;
    }>;
    approveJob(jobId: string, adminId: string): Promise<import("mongoose").Document<unknown, {}, JobDocument, {}, {}> & Job & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    rejectJob(jobId: string, rejectionReason: string, adminId: string): Promise<import("mongoose").Document<unknown, {}, JobDocument, {}, {}> & Job & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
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
    getDashboardStats(): Promise<{
        totalUsers: number;
        totalCompanies: number;
        approvedCompanies: number;
        pendingCompanies: number;
        totalJobs: number;
        approvedJobs: number;
        pendingJobs: number;
        totalApplications: number;
    }>;
    createAdminUser(email: string, password: string, fullName: string): Promise<{
        id: import("mongoose").Types.ObjectId;
        email: string;
        fullName: string;
        role: UserRole;
    }>;
}
//# sourceMappingURL=admin.service.d.ts.map