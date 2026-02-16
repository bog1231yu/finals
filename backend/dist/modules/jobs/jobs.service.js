"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.JobsService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const job_schema_1 = require("./schemas/job.schema");
let JobsService = class JobsService {
    constructor(jobModel) {
        this.jobModel = jobModel;
    }
    async createJob(companyId, createJobDto) {
        const job = await this.jobModel.create({
            ...createJobDto,
            company: companyId,
            status: job_schema_1.JobStatus.PENDING,
        });
        return job.populate('company');
    }
    async findById(id) {
        const job = await this.jobModel
            .findById(id)
            .populate('company', '-password')
            .populate('approvedBy', '-password');
        if (!job) {
            throw new common_1.NotFoundException('Job not found');
        }
        return job;
    }
    async findApprovedJobs(filters = {}) {
        const query = { status: job_schema_1.JobStatus.APPROVED, isClosed: false };
        if (filters.search) {
            query.$text = { $search: filters.search };
        }
        if (filters.category) {
            query.category = filters.category;
        }
        if (filters.location) {
            query.location = { $regex: filters.location, $options: 'i' };
        }
        if (filters.minSalary) {
            query.minSalary = { $gte: filters.minSalary };
        }
        if (filters.maxSalary) {
            query.maxSalary = { $lte: filters.maxSalary };
        }
        const skip = filters.skip || 0;
        const limit = filters.limit || 10;
        const jobs = await this.jobModel
            .find(query)
            .populate('company', '-password')
            .skip(skip)
            .limit(limit)
            .sort({ createdAt: -1 });
        const total = await this.jobModel.countDocuments(query);
        return { jobs, total };
    }
    async findJobsByCompany(companyId, skip = 0, limit = 10) {
        const jobs = await this.jobModel
            .find({ company: companyId })
            .skip(skip)
            .limit(limit)
            .sort({ createdAt: -1 });
        const total = await this.jobModel.countDocuments({ company: companyId });
        return { jobs, total };
    }
    async findPendingJobs(skip = 0, limit = 10) {
        const jobs = await this.jobModel
            .find({ status: job_schema_1.JobStatus.PENDING })
            .populate('company', '-password')
            .skip(skip)
            .limit(limit)
            .sort({ createdAt: -1 });
        const total = await this.jobModel.countDocuments({ status: job_schema_1.JobStatus.PENDING });
        return { jobs, total };
    }
    async updateJob(id, companyId, updateJobDto) {
        const job = await this.jobModel.findById(id);
        if (!job) {
            throw new common_1.NotFoundException('Job not found');
        }
        if (job.company.toString() !== companyId) {
            throw new common_1.BadRequestException('You can only update your own jobs');
        }
        Object.assign(job, updateJobDto);
        return job.save();
    }
    async deleteJob(id, companyId) {
        const job = await this.jobModel.findById(id);
        if (!job) {
            throw new common_1.NotFoundException('Job not found');
        }
        if (job.company.toString() !== companyId) {
            throw new common_1.BadRequestException('You can only delete your own jobs');
        }
        return this.jobModel.findByIdAndDelete(id);
    }
    async approveJob(id, approvedBy) {
        const job = await this.jobModel.findByIdAndUpdate(id, {
            status: job_schema_1.JobStatus.APPROVED,
            approvedBy,
            approvedAt: new Date(),
        }, { new: true });
        if (!job) {
            throw new common_1.NotFoundException('Job not found');
        }
        return job;
    }
    async rejectJob(id, rejectionReason) {
        const job = await this.jobModel.findByIdAndUpdate(id, {
            status: job_schema_1.JobStatus.REJECTED,
            rejectionReason,
        }, { new: true });
        if (!job) {
            throw new common_1.NotFoundException('Job not found');
        }
        return job;
    }
    async closeJob(id) {
        const job = await this.jobModel.findByIdAndUpdate(id, {
            isClosed: true,
            closedAt: new Date(),
        }, { new: true });
        if (!job) {
            throw new common_1.NotFoundException('Job not found');
        }
        return job;
    }
    async getAllJobs(skip = 0, limit = 10) {
        const jobs = await this.jobModel
            .find()
            .populate('company', '-password')
            .skip(skip)
            .limit(limit)
            .sort({ createdAt: -1 });
        const total = await this.jobModel.countDocuments();
        return { jobs, total };
    }
    async increaseApplicantCount(jobId) {
        return this.jobModel.findByIdAndUpdate(jobId, { $inc: { applicantCount: 1 } }, { new: true });
    }
};
exports.JobsService = JobsService;
exports.JobsService = JobsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(job_schema_1.Job.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], JobsService);
//# sourceMappingURL=jobs.service.js.map