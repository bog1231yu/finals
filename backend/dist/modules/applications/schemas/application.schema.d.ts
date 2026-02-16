import 'reflect-metadata';
import { Document, Types } from 'mongoose';
export type ApplicationDocument = Application & Document;
export declare enum ApplicationStatus {
    SUBMITTED = "submitted",
    REVIEWED = "reviewed",
    REJECTED = "rejected",
    ACCEPTED = "accepted",
    WITHDRAWN = "withdrawn"
}
export declare class Application {
    user: Types.ObjectId;
    job: Types.ObjectId;
    company: Types.ObjectId;
    cvPath: string;
    coverLetter?: string;
    status: ApplicationStatus;
    submittedAt: Date;
    reviewedAt?: Date;
    reviewNotes?: string;
    isViewed: boolean;
    viewedAt?: Date;
    rejectedAt?: Date;
    rejectionReason?: string;
}
export declare const ApplicationSchema: import("mongoose").Schema<Application, import("mongoose").Model<Application, any, any, any, Document<unknown, any, Application, any, {}> & Application & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Application, Document<unknown, {}, import("mongoose").FlatRecord<Application>, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").FlatRecord<Application> & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>;
//# sourceMappingURL=application.schema.d.ts.map