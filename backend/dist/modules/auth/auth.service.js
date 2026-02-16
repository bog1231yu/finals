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
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const user_schema_1 = require("../users/schemas/user.schema");
const company_schema_1 = require("../companies/schemas/company.schema");
let AuthService = class AuthService {
    constructor(userModel, companyModel, jwtService) {
        this.userModel = userModel;
        this.companyModel = companyModel;
        this.jwtService = jwtService;
    }
    async registerUser(createUserDto) {
        const { email, password, fullName } = createUserDto;
        // Check if user already exists
        const existingUser = await this.userModel.findOne({ email });
        if (existingUser) {
            throw new common_1.BadRequestException('User with this email already exists');
        }
        // Create new user
        const user = await this.userModel.create({
            email,
            password,
            fullName,
            role: user_schema_1.UserRole.USER,
        });
        const token = this.generateToken(user._id, user.role);
        return {
            id: user._id,
            email: user.email,
            fullName: user.fullName,
            role: user.role,
            token,
        };
    }
    async registerCompany(createCompanyDto) {
        const { email, password, companyName } = createCompanyDto;
        // Check if company already exists
        const existingCompany = await this.companyModel.findOne({ email });
        if (existingCompany) {
            throw new common_1.BadRequestException('Company with this email already exists');
        }
        // Create new company (status is pending by default)
        const company = await this.companyModel.create({
            email,
            password,
            companyName,
            role: user_schema_1.UserRole.COMPANY,
        });
        const token = this.generateToken(company._id, user_schema_1.UserRole.COMPANY);
        return {
            id: company._id,
            email: company.email,
            companyName: company.companyName,
            status: company.status,
            role: user_schema_1.UserRole.COMPANY,
            token,
        };
    }
    async loginUser(loginDto) {
        const { email, password, userType } = loginDto;
        let user;
        let role;
        if (userType === 'company') {
            user = await this.companyModel.findOne({ email });
            role = user_schema_1.UserRole.COMPANY;
        }
        else {
            user = await this.userModel.findOne({ email });
            role = user_schema_1.UserRole.USER;
        }
        if (!user) {
            throw new common_1.UnauthorizedException('Invalid email or password');
        }
        const isPasswordValid = await user.comparePassword(password);
        if (!isPasswordValid) {
            throw new common_1.UnauthorizedException('Invalid email or password');
        }
        // Update last login
        user.lastLogin = new Date();
        await user.save();
        const token = this.generateToken(user._id, role);
        if (userType === 'company') {
            return {
                id: user._id,
                email: user.email,
                companyName: user.companyName,
                status: user.status,
                role: user_schema_1.UserRole.COMPANY,
                token,
            };
        }
        return {
            id: user._id,
            email: user.email,
            fullName: user.fullName,
            role: user_schema_1.UserRole.USER,
            token,
        };
    }
    generateToken(userId, role) {
        const payload = { sub: userId, role };
        return this.jwtService.sign(payload);
    }
    async validateToken(token) {
        try {
            return this.jwtService.verify(token);
        }
        catch (error) {
            throw new common_1.UnauthorizedException('Invalid token');
        }
    }
    async getUserByEmail(email) {
        return this.userModel.findOne({ email });
    }
    async getCompanyByEmail(email) {
        return this.companyModel.findOne({ email });
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(user_schema_1.User.name)),
    __param(1, (0, mongoose_1.InjectModel)(company_schema_1.Company.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_2.Model,
        jwt_1.JwtService])
], AuthService);
//# sourceMappingURL=auth.service.js.map