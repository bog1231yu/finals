import { JwtService } from '@nestjs/jwt';
import { Model } from 'mongoose';
import { User, UserDocument, UserRole } from '../users/schemas/user.schema';
import { Company, CompanyDocument } from '../companies/schemas/company.schema';
import { CreateUserDto } from '../users/dto/create-user.dto';
import { CreateCompanyDto } from '../companies/dto/create-company.dto';
import { LoginDto } from './dto/login.dto';
export declare class AuthService {
    private userModel;
    private companyModel;
    private jwtService;
    constructor(userModel: Model<UserDocument>, companyModel: Model<CompanyDocument>, jwtService: JwtService);
    registerUser(createUserDto: CreateUserDto): Promise<{
        id: import("mongoose").Types.ObjectId;
        email: string;
        fullName: string;
        role: UserRole;
        token: string;
    }>;
    registerCompany(createCompanyDto: CreateCompanyDto): Promise<{
        id: import("mongoose").Types.ObjectId;
        email: string;
        companyName: string;
        status: import("../companies/schemas/company.schema").CompanyStatus;
        role: UserRole;
        token: string;
    }>;
    loginUser(loginDto: LoginDto): Promise<{
        id: any;
        email: any;
        companyName: any;
        status: any;
        role: UserRole;
        token: string;
        fullName?: undefined;
    } | {
        id: any;
        email: any;
        fullName: any;
        role: UserRole;
        token: string;
        companyName?: undefined;
        status?: undefined;
    }>;
    private generateToken;
    validateToken(token: string): Promise<any>;
    getUserByEmail(email: string): Promise<(import("mongoose").Document<unknown, {}, UserDocument, {}, {}> & User & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }) | null>;
    getCompanyByEmail(email: string): Promise<(import("mongoose").Document<unknown, {}, CompanyDocument, {}, {}> & Company & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }) | null>;
}
//# sourceMappingURL=auth.service.d.ts.map