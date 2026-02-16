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
exports.ApplicationsService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const application_schema_1 = require("./schemas/application.schema");
const job_schema_1 = require("../jobs/schemas/job.schema");
const company_schema_1 = require("../companies/schemas/company.schema");
const user_schema_1 = require("../users/schemas/user.schema");
const email_service_1 = require("../../common/services/email.service");
const s3_service_1 = require("../../common/services/s3.service");
let ApplicationsService = class ApplicationsService {
    constructor(applicationModel, jobModel, companyModel, userModel, emailService, s3Service) {
        this.applicationModel = applicationModel;
        this.jobModel = jobModel;
        this.companyModel = companyModel;
        this.userModel = userModel;
        this.emailService = emailService;
        this.s3Service = s3Service;
    }
    async applyToJob(userId, createApplicationDto, cvFile) {
        const { jobId, coverLetter } = createApplicationDto;
        // Check if job exists and is approved
        const job = await this.jobModel.findById(jobId);
        if (!job) {
            throw new common_1.NotFoundException('Job not found');
        }
        if (job.status !== 'approved') {
            throw new common_1.BadRequestException('Job is not available for applications');
        }
        // Check if user already applied
        const existingApplication = await this.applicationModel.findOne({
            user: userId,
            job: jobId,
        });
        if (existingApplication) {
            throw new common_1.BadRequestException('You have already applied for this job');
        }
        // Upload CV to S3
        let cvPath = '';
        if (cvFile) {
            try {
                cvPath = await this.s3Service.uploadFile(cvFile, 'cv');
            }
            catch (error) {
                throw new common_1.BadRequestException('Failed to upload CV');
            }
        }
        // Get user and company details
        const [user, company] = await Promise.all([
            this.userModel.findById(userId),
            this.companyModel.findById(job.company),
        ]);
        if (!user) {
            throw new common_1.NotFoundException('User not found');
        }
        if (!company) {
            throw new common_1.NotFoundException('Company not found');
        }
        // Create application
        const application = await this.applicationModel.create({
            user: userId,
            job: jobId,
            company: job.company,
            cvPath,
            coverLetter,
            submittedAt: new Date(),
            status: application_schema_1.ApplicationStatus.SUBMITTED,
        });
        // Increase applicant count
        await this.jobModel.findByIdAndUpdate(jobId, {
            $inc: { applicantCount: 1 },
        });
        // Send email notification to company
        await this.emailService.sendApplicationNotification(company.email, company.companyName, job.title, user.fullName, user.email);
        return application.populate(['user', 'job', 'company']);
    }
    async getApplicationsByUser(userId, skip = 0, limit = 10) {
        const applications = await this.applicationModel
            .find({ user: userId })
            .populate('job')
            .populate('company', '-password')
            .skip(skip)
            .limit(limit)
            .sort({ createdAt: -1 });
        const total = await this.applicationModel.countDocuments({ user: userId });
        return { applications, total };
    }
    async getApplicationsByJob(jobId, companyId) {
        // Verify company ownership
        const job = await this.jobModel.findById(jobId);
        if (!job) {
            throw new common_1.NotFoundException('Job not found');
        }
        if (job.company.toString() !== companyId) {
            throw new common_1.ForbiddenException('You can only view applications for your own jobs');
        }
        const applications = await this.applicationModel
            .find({ job: jobId })
            .populate('user', '-password')
            .sort({ createdAt: -1 });
        return applications;
    }
    async getApplicationsByCompany(companyId, skip = 0, limit = 10) {
        const applications = await this.applicationModel
            .find({ company: companyId })
            .populate('user', '-password')
            .populate('job')
            .skip(skip)
            .limit(limit)
            .sort({ createdAt: -1 });
        const total = await this.applicationModel.countDocuments({ company: companyId });
        return { applications, total };
    }
    async getApplicationById(id) {
        const application = await this.applicationModel
            .findById(id)
            .populate('user', '-password')
            .populate('job')
            .populate('company', '-password');
        if (!application) {
            throw new common_1.NotFoundException('Application not found');
        }
        return application;
    }
    async updateApplicationStatus(id, companyId, updateApplicationStatusDto) {
        const application = await this.getApplicationById(id);
        if (application.company._id.toString() !== companyId) {
            throw new common_1.ForbiddenException('You can only update applications for your own jobs');
        }
        const updateData = {
            status: updateApplicationStatusDto.status,
            isViewed: true,
            viewedAt: new Date(),
        };
        if (updateApplicationStatusDto.reviewNotes) {
            updateData.reviewNotes = updateApplicationStatusDto.reviewNotes;
        }
        if (updateApplicationStatusDto.rejectionReason && updateApplicationStatusDto.status === application_schema_1.ApplicationStatus.REJECTED) {
            updateData.rejectionReason = updateApplicationStatusDto.rejectionReason;
            updateData.rejectedAt = new Date();
        }
        if (updateApplicationStatusDto.status === application_schema_1.ApplicationStatus.REVIEWED) {
            updateData.reviewedAt = new Date();
        }
        const updated = await this.applicationModel.findByIdAndUpdate(id, updateData, {
            new: true,
        });
        return updated;
    }
    async getApplicationStats(companyId) {
        const total = await this.applicationModel.countDocuments({ company: companyId });
        const submitted = await this.applicationModel.countDocuments({
            company: companyId,
            status: application_schema_1.ApplicationStatus.SUBMITTED,
        });
        const reviewed = await this.applicationModel.countDocuments({
            company: companyId,
            status: application_schema_1.ApplicationStatus.REVIEWED,
        });
        const accepted = await this.applicationModel.countDocuments({
            company: companyId,
            status: application_schema_1.ApplicationStatus.ACCEPTED,
        });
        const rejected = await this.applicationModel.countDocuments({
            company: companyId,
            status: application_schema_1.ApplicationStatus.REJECTED,
        });
        return { total, submitted, reviewed, accepted, rejected };
    }
    async getCvDownloadUrl(applicationId, companyId) {
        const application = await this.getApplicationById(applicationId);
        if (application.company._id.toString() !== companyId) {
            throw new common_1.ForbiddenException('You can only download CVs from your own applications');
        }
        return this.s3Service.getDownloadUrl(application.cvPath);
    }
    async withdrawApplication(id, userId) {
        const application = await this.getApplicationById(id);
        if (application.user._id.toString() !== userId) {
            throw new common_1.ForbiddenException('You can only withdraw your own applications');
        }
        return this.applicationModel.findByIdAndUpdate(id, { status: application_schema_1.ApplicationStatus.WITHDRAWN }, { new: true });
    }
    async markAsViewed(id, companyId) {
        const application = await this.getApplicationById(id);
        if (application.company._id.toString() !== companyId) {
            throw new common_1.ForbiddenException('You can only mark your own applications as viewed');
        }
        return this.applicationModel.findByIdAndUpdate(id, { isViewed: true, viewedAt: new Date() }, { new: true });
    }
};
exports.ApplicationsService = ApplicationsService;
exports.ApplicationsService = ApplicationsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(application_schema_1.Application.name)),
    __param(1, (0, mongoose_1.InjectModel)(job_schema_1.Job.name)),
    __param(2, (0, mongoose_1.InjectModel)(company_schema_1.Company.name)),
    __param(3, (0, mongoose_1.InjectModel)(user_schema_1.User.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model,
        email_service_1.EmailService,
        s3_service_1.S3Service])
], ApplicationsService);
//# sourceMappingURL=applications.service.js.map