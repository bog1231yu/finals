import 'reflect-metadata';
import { Document, Types } from 'mongoose';
export type CompanyDocument = Company & Document;
export declare enum CompanyStatus {
    PENDING = "pending",
    APPROVED = "approved",
    REJECTED = "rejected",
    BANNED = "banned"
}
export declare class Company {
    email: string;
    password: string;
    companyName: string;
    description?: string;
    website?: string;
    phone?: string;
    logo?: string;
    address?: string;
    city?: string;
    country?: string;
    status: CompanyStatus;
    approvedBy?: Types.ObjectId;
    approvedAt?: Date;
    rejectionReason?: string;
    isActive: boolean;
    lastLogin?: Date;
}
export declare const CompanySchema: import("mongoose").Schema<Company, import("mongoose").Model<Company, any, any, any, Document<unknown, any, Company, any, {}> & Company & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Company, Document<unknown, {}, import("mongoose").FlatRecord<Company>, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").FlatRecord<Company> & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>;
//# sourceMappingURL=company.schema.d.ts.map