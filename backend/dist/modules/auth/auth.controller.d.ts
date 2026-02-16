import { AuthService } from './auth.service';
import { CreateUserDto } from '../users/dto/create-user.dto';
import { CreateCompanyDto } from '../companies/dto/create-company.dto';
import { LoginDto } from './dto/login.dto';
export declare class AuthController {
    private authService;
    constructor(authService: AuthService);
    registerUser(createUserDto: CreateUserDto): Promise<{
        id: import("mongoose").Types.ObjectId;
        email: string;
        fullName: string;
        role: import("../users/schemas/user.schema").UserRole;
        token: string;
    }>;
    registerCompany(createCompanyDto: CreateCompanyDto): Promise<{
        id: import("mongoose").Types.ObjectId;
        email: string;
        companyName: string;
        status: import("../companies/schemas/company.schema").CompanyStatus;
        role: import("../users/schemas/user.schema").UserRole;
        token: string;
    }>;
    login(loginDto: LoginDto): Promise<{
        id: any;
        email: any;
        companyName: any;
        status: any;
        role: import("../users/schemas/user.schema").UserRole;
        token: string;
        fullName?: undefined;
    } | {
        id: any;
        email: any;
        fullName: any;
        role: import("../users/schemas/user.schema").UserRole;
        token: string;
        companyName?: undefined;
        status?: undefined;
    }>;
}
//# sourceMappingURL=auth.controller.d.ts.map