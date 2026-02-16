import { CompaniesService } from './companies.service';
import { UpdateCompanyDto } from './dto/create-company.dto';
export declare class CompaniesController {
    private companiesService;
    constructor(companiesService: CompaniesService);
    getProfile(req: any): Promise<import("./schemas/company.schema").CompanyDocument>;
    updateProfile(req: any, updateCompanyDto: UpdateCompanyDto): Promise<import("mongoose").Document<unknown, {}, import("./schemas/company.schema").CompanyDocument, {}, {}> & import("./schemas/company.schema").Company & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    getApprovedCompanies(): Promise<(import("mongoose").Document<unknown, {}, import("./schemas/company.schema").CompanyDocument, {}, {}> & import("./schemas/company.schema").Company & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    getCompanyById(id: string): Promise<import("./schemas/company.schema").CompanyDocument>;
    getAllCompanies(): Promise<(import("mongoose").Document<unknown, {}, import("./schemas/company.schema").CompanyDocument, {}, {}> & import("./schemas/company.schema").Company & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
}
//# sourceMappingURL=companies.controller.d.ts.map