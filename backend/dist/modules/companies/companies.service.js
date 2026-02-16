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
exports.CompaniesService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const company_schema_1 = require("./schemas/company.schema");
let CompaniesService = class CompaniesService {
    constructor(companyModel) {
        this.companyModel = companyModel;
    }
    async findById(id) {
        const company = await this.companyModel.findById(id).select('-password');
        if (!company) {
            throw new common_1.NotFoundException('Company not found');
        }
        return company;
    }
    async findByEmail(email) {
        return this.companyModel.findOne({ email });
    }
    async findApprovedCompanies(skip = 0, limit = 10) {
        return this.companyModel
            .find({ status: company_schema_1.CompanyStatus.APPROVED, isActive: true })
            .select('-password')
            .skip(skip)
            .limit(limit)
            .sort({ createdAt: -1 });
    }
    async findPendingCompanies(skip = 0, limit = 10) {
        return this.companyModel
            .find({ status: company_schema_1.CompanyStatus.PENDING })
            .select('-password')
            .skip(skip)
            .limit(limit)
            .sort({ createdAt: -1 });
    }
    async updateProfile(id, updateCompanyDto) {
        const company = await this.companyModel
            .findByIdAndUpdate(id, updateCompanyDto, { new: true })
            .select('-password');
        if (!company) {
            throw new common_1.NotFoundException('Company not found');
        }
        return company;
    }
    async approveCompany(id, approvedBy) {
        const company = await this.companyModel.findByIdAndUpdate(id, {
            status: company_schema_1.CompanyStatus.APPROVED,
            approvedBy,
            approvedAt: new Date(),
        }, { new: true });
        if (!company) {
            throw new common_1.NotFoundException('Company not found');
        }
        return company;
    }
    async rejectCompany(id, rejectionReason) {
        const company = await this.companyModel.findByIdAndUpdate(id, {
            status: company_schema_1.CompanyStatus.REJECTED,
            rejectionReason,
        }, { new: true });
        if (!company) {
            throw new common_1.NotFoundException('Company not found');
        }
        return company;
    }
    async banCompany(id) {
        const company = await this.companyModel.findByIdAndUpdate(id, {
            status: company_schema_1.CompanyStatus.BANNED,
            isActive: false,
        }, { new: true });
        if (!company) {
            throw new common_1.NotFoundException('Company not found');
        }
        return company;
    }
    async getAllCompanies(skip = 0, limit = 10) {
        return this.companyModel
            .find()
            .select('-password')
            .skip(skip)
            .limit(limit)
            .sort({ createdAt: -1 });
    }
    async getCompanyStats(companyId) {
        const company = await this.findById(companyId);
        if (!company) {
            throw new common_1.NotFoundException('Company not found');
        }
        return company;
    }
};
exports.CompaniesService = CompaniesService;
exports.CompaniesService = CompaniesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(company_schema_1.Company.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], CompaniesService);
//# sourceMappingURL=companies.service.js.map