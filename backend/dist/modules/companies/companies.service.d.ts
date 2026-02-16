import { Model } from 'mongoose';
import { Company, CompanyDocument } from './schemas/company.schema';
import { UpdateCompanyDto } from './dto/create-company.dto';
export declare class CompaniesService {
    private companyModel;
    constructor(companyModel: Model<CompanyDocument>);
    findById(id: string): Promise<CompanyDocument>;
    findByEmail(email: string): Promise<CompanyDocument | null>;
    findApprovedCompanies(skip?: number, limit?: number): Promise<(import("mongoose").Document<unknown, {}, CompanyDocument, {}, {}> & Company & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    findPendingCompanies(skip?: number, limit?: number): Promise<(import("mongoose").Document<unknown, {}, CompanyDocument, {}, {}> & Company & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    updateProfile(id: string, updateCompanyDto: UpdateCompanyDto): Promise<import("mongoose").Document<unknown, {}, CompanyDocument, {}, {}> & Company & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    approveCompany(id: string, approvedBy: string): Promise<import("mongoose").Document<unknown, {}, CompanyDocument, {}, {}> & Company & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    rejectCompany(id: string, rejectionReason: string): Promise<import("mongoose").Document<unknown, {}, CompanyDocument, {}, {}> & Company & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    banCompany(id: string): Promise<import("mongoose").Document<unknown, {}, CompanyDocument, {}, {}> & Company & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    getAllCompanies(skip?: number, limit?: number): Promise<(import("mongoose").Document<unknown, {}, CompanyDocument, {}, {}> & Company & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    getCompanyStats(companyId: string): Promise<CompanyDocument>;
}
//# sourceMappingURL=companies.service.d.ts.map