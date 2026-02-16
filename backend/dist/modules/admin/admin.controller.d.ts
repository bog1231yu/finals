import { AdminService } from './admin.service';
export declare class AdminController {
    private adminService;
    constructor(adminService: AdminService);
    getDashboardStats(req: any): Promise<{
        totalUsers: number;
        totalCompanies: number;
        approvedCompanies: number;
        pendingCompanies: number;
        totalJobs: number;
        approvedJobs: number;
        pendingJobs: number;
        totalApplications: number;
    }>;
    getPendingCompanies(req: any): Promise<{
        companies: (import("mongoose").Document<unknown, {}, import("../companies/schemas/company.schema").CompanyDocument, {}, {}> & import("../companies/schemas/company.schema").Company & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        total: number;
    }>;
    getAllCompanies(req: any): Promise<{
        companies: (import("mongoose").Document<unknown, {}, import("../companies/schemas/company.schema").CompanyDocument, {}, {}> & import("../companies/schemas/company.schema").Company & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        total: number;
    }>;
    approveCompany(req: any, id: string): Promise<import("mongoose").Document<unknown, {}, import("../companies/schemas/company.schema").CompanyDocument, {}, {}> & import("../companies/schemas/company.schema").Company & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    rejectCompany(req: any, id: string, body: {
        rejectionReason: string;
    }): Promise<import("mongoose").Document<unknown, {}, import("../companies/schemas/company.schema").CompanyDocument, {}, {}> & import("../companies/schemas/company.schema").Company & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    banCompany(req: any, id: string): Promise<import("mongoose").Document<unknown, {}, import("../companies/schemas/company.schema").CompanyDocument, {}, {}> & import("../companies/schemas/company.schema").Company & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    getPendingJobs(req: any): Promise<{
        jobs: (import("mongoose").Document<unknown, {}, import("../jobs/schemas/job.schema").JobDocument, {}, {}> & import("../jobs/schemas/job.schema").Job & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        total: number;
    }>;
    getAllJobs(req: any): Promise<{
        jobs: (import("mongoose").Document<unknown, {}, import("../jobs/schemas/job.schema").JobDocument, {}, {}> & import("../jobs/schemas/job.schema").Job & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        total: number;
    }>;
    approveJob(req: any, id: string): Promise<import("mongoose").Document<unknown, {}, import("../jobs/schemas/job.schema").JobDocument, {}, {}> & import("../jobs/schemas/job.schema").Job & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    rejectJob(req: any, id: string, body: {
        rejectionReason: string;
    }): Promise<import("mongoose").Document<unknown, {}, import("../jobs/schemas/job.schema").JobDocument, {}, {}> & import("../jobs/schemas/job.schema").Job & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
}
//# sourceMappingURL=admin.controller.d.ts.map