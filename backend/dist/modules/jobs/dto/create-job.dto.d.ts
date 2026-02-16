export declare class CreateJobDto {
    title: string;
    description: string;
    category: string;
    location: string;
    minSalary?: number;
    maxSalary?: number;
    currency?: string;
    requirements?: string[];
    benefits?: string[];
    jobType?: string;
    experience?: string;
    applicationDeadline?: Date;
}
export declare class UpdateJobDto {
    title?: string;
    description?: string;
    category?: string;
    location?: string;
    minSalary?: number;
    maxSalary?: number;
    requirements?: string[];
    benefits?: string[];
    applicationDeadline?: Date;
}
export declare class FilterJobsDto {
    search?: string;
    category?: string;
    location?: string;
    minSalary?: number;
    maxSalary?: number;
    skip?: number;
    limit?: number;
}
//# sourceMappingURL=create-job.dto.d.ts.map