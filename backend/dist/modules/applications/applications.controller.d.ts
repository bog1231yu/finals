import { ApplicationsService } from './applications.service';
import { CreateApplicationDto, UpdateApplicationStatusDto } from './dto/create-application.dto';
export declare class ApplicationsController {
    private applicationsService;
    constructor(applicationsService: ApplicationsService);
    applyToJob(req: any, createApplicationDto: CreateApplicationDto, cvFile: any): Promise<Omit<import("mongoose").Document<unknown, {}, import("./schemas/application.schema").ApplicationDocument, {}, {}> & import("./schemas/application.schema").Application & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, never>>;
    getMyApplications(req: any): Promise<{
        applications: (import("mongoose").Document<unknown, {}, import("./schemas/application.schema").ApplicationDocument, {}, {}> & import("./schemas/application.schema").Application & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        total: number;
    }>;
    getApplicationsByJob(req: any, jobId: string): Promise<(import("mongoose").Document<unknown, {}, import("./schemas/application.schema").ApplicationDocument, {}, {}> & import("./schemas/application.schema").Application & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    getApplicationsByCompany(req: any): Promise<{
        applications: (import("mongoose").Document<unknown, {}, import("./schemas/application.schema").ApplicationDocument, {}, {}> & import("./schemas/application.schema").Application & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        total: number;
    }>;
    getApplicationById(id: string): Promise<import("mongoose").Document<unknown, {}, import("./schemas/application.schema").ApplicationDocument, {}, {}> & import("./schemas/application.schema").Application & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    updateApplicationStatus(req: any, id: string, updateApplicationStatusDto: UpdateApplicationStatusDto): Promise<(import("mongoose").Document<unknown, {}, import("./schemas/application.schema").ApplicationDocument, {}, {}> & import("./schemas/application.schema").Application & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }) | null>;
    getCvDownloadUrl(req: any, id: string): Promise<{
        url: string;
    }>;
    withdrawApplication(req: any, id: string): Promise<(import("mongoose").Document<unknown, {}, import("./schemas/application.schema").ApplicationDocument, {}, {}> & import("./schemas/application.schema").Application & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }) | null>;
    getStats(req: any): Promise<{
        total: number;
        submitted: number;
        reviewed: number;
        accepted: number;
        rejected: number;
    }>;
}
//# sourceMappingURL=applications.controller.d.ts.map