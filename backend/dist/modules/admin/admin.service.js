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
exports.AdminService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const user_schema_1 = require("../users/schemas/user.schema");
const company_schema_1 = require("../companies/schemas/company.schema");
const job_schema_1 = require("../jobs/schemas/job.schema");
const application_schema_1 = require("../applications/schemas/application.schema");
const email_service_1 = require("../../common/services/email.service");
let AdminService = class AdminService {
    constructor(userModel, companyModel, jobModel, applicationModel, emailService) {
        this.userModel = userModel;
        this.companyModel = companyModel;
        this.jobModel = jobModel;
        this.applicationModel = applicationModel;
        this.emailService = emailService;
    }
    async verifyAdminAccess(userId) {
        const user = await this.userModel.findById(userId);
        if (!user || user.role !== user_schema_1.UserRole.ADMIN) {
            throw new common_1.ForbiddenException('You do not have admin access');
        }
        return true;
    }
    // Company Management
    async getPendingCompanies(skip = 0, limit = 10) {
        const companies = await this.companyModel
            .find({ status: company_schema_1.CompanyStatus.PENDING })
            .select('-password')
            .skip(skip)
            .limit(limit)
            .sort({ createdAt: -1 });
        const total = await this.companyModel.countDocuments({
            status: company_schema_1.CompanyStatus.PENDING,
        });
        return { companies, total };
    }
    async approveCompany(companyId, adminId) {
        await this.verifyAdminAccess(adminId);
        const company = await this.companyModel.findByIdAndUpdate(companyId, {
            status: company_schema_1.CompanyStatus.APPROVED,
            approvedBy: adminId,
            approvedAt: new Date(),
        }, { new: true });
        if (!company) {
            throw new common_1.NotFoundException('Company not found');
        }
        // Send approval email
        await this.emailService.sendCompanyApprovalNotification(company.email, company.companyName);
        return company;
    }
    async rejectCompany(companyId, rejectionReason, adminId) {
        await this.verifyAdminAccess(adminId);
        const company = await this.companyModel.findByIdAndUpdate(companyId, {
            status: company_schema_1.CompanyStatus.REJECTED,
            rejectionReason,
        }, { new: true });
        if (!company) {
            throw new common_1.NotFoundException('Company not found');
        }
        return company;
    }
    async banCompany(companyId, adminId) {
        await this.verifyAdminAccess(adminId);
        const company = await this.companyModel.findByIdAndUpdate(companyId, {
            status: company_schema_1.CompanyStatus.BANNED,
            isActive: false,
        }, { new: true });
        if (!company) {
            throw new common_1.NotFoundException('Company not found');
        }
        return company;
    }
    async getAllCompanies(skip = 0, limit = 10) {
        const companies = await this.companyModel
            .find()
            .select('-password')
            .skip(skip)
            .limit(limit)
            .sort({ createdAt: -1 });
        const total = await this.companyModel.countDocuments();
        return { companies, total };
    }
    // Job Management
    async getPendingJobs(skip = 0, limit = 10) {
        const jobs = await this.jobModel
            .find({ status: job_schema_1.JobStatus.PENDING })
            .populate('company', '-password')
            .skip(skip)
            .limit(limit)
            .sort({ createdAt: -1 });
        const total = await this.jobModel.countDocuments({ status: job_schema_1.JobStatus.PENDING });
        return { jobs, total };
    }
    async approveJob(jobId, adminId) {
        await this.verifyAdminAccess(adminId);
        const job = await this.jobModel.findByIdAndUpdate(jobId, {
            status: job_schema_1.JobStatus.APPROVED,
            approvedBy: adminId,
            approvedAt: new Date(),
        }, { new: true });
        if (!job) {
            throw new common_1.NotFoundException('Job not found');
        }
        // Send job approval email to company
        const company = await this.companyModel.findById(job.company);
        if (company) {
            await this.emailService.sendJobApprovalNotification(company.email, job.title);
        }
        return job;
    }
    async rejectJob(jobId, rejectionReason, adminId) {
        await this.verifyAdminAccess(adminId);
        const job = await this.jobModel.findByIdAndUpdate(jobId, {
            status: job_schema_1.JobStatus.REJECTED,
            rejectionReason,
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
    // Dashboard Statistics
    async getDashboardStats() {
        const totalUsers = await this.userModel.countDocuments({ role: user_schema_1.UserRole.USER, isActive: true });
        const totalCompanies = await this.companyModel.countDocuments();
        const approvedCompanies = await this.companyModel.countDocuments({
            status: company_schema_1.CompanyStatus.APPROVED,
        });
        const pendingCompanies = await this.companyModel.countDocuments({
            status: company_schema_1.CompanyStatus.PENDING,
        });
        const totalJobs = await this.jobModel.countDocuments();
        const approvedJobs = await this.jobModel.countDocuments({ status: job_schema_1.JobStatus.APPROVED });
        const pendingJobs = await this.jobModel.countDocuments({ status: job_schema_1.JobStatus.PENDING });
        const totalApplications = await this.applicationModel.countDocuments();
        return {
            totalUsers,
            totalCompanies,
            approvedCompanies,
            pendingCompanies,
            totalJobs,
            approvedJobs,
            pendingJobs,
            totalApplications,
        };
    }
    async createAdminUser(email, password, fullName) {
        const existingUser = await this.userModel.findOne({ email });
        if (existingUser) {
            throw new common_1.BadRequestException('User with this email already exists');
        }
        const admin = await this.userModel.create({
            email,
            password,
            fullName,
            role: user_schema_1.UserRole.ADMIN,
        });
        return {
            id: admin._id,
            email: admin.email,
            fullName: admin.fullName,
            role: admin.role,
        };
    }
};
exports.AdminService = AdminService;
exports.AdminService = AdminService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(user_schema_1.User.name)),
    __param(1, (0, mongoose_1.InjectModel)(company_schema_1.Company.name)),
    __param(2, (0, mongoose_1.InjectModel)(job_schema_1.Job.name)),
    __param(3, (0, mongoose_1.InjectModel)(application_schema_1.Application.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model,
        email_service_1.EmailService])
], AdminService);
//# sourceMappingURL=admin.service.js.map