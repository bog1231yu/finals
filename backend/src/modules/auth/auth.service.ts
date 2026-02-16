import {
  Injectable,
  BadRequestException,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument, UserRole } from '../users/schemas/user.schema';
import { Company, CompanyDocument } from '../companies/schemas/company.schema';
import { CreateUserDto } from '../users/dto/create-user.dto';
import { CreateCompanyDto } from '../companies/dto/create-company.dto';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(User.name) private userModel: Model<UserDocument>,
    @InjectModel(Company.name) private companyModel: Model<CompanyDocument>,
    private jwtService: JwtService,
  ) {}

  async registerUser(createUserDto: CreateUserDto) {
    const { email, password, fullName } = createUserDto;

    // Check if user already exists
    const existingUser = await this.userModel.findOne({ email });
    if (existingUser) {
      throw new BadRequestException('User with this email already exists');
    }

    // Create new user
    const user = await this.userModel.create({
      email,
      password,
      fullName,
      role: UserRole.USER,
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

  async registerCompany(createCompanyDto: CreateCompanyDto) {
    const { email, password, companyName } = createCompanyDto;

    // Check if company already exists
    const existingCompany = await this.companyModel.findOne({ email });
    if (existingCompany) {
      throw new BadRequestException('Company with this email already exists');
    }

    // Create new company (status is pending by default)
    const company = await this.companyModel.create({
      email,
      password,
      companyName,
      role: UserRole.COMPANY,
    });

    const token = this.generateToken(company._id, UserRole.COMPANY);
    return {
      id: company._id,
      email: company.email,
      companyName: company.companyName,
      status: company.status,
      role: UserRole.COMPANY,
      token,
    };
  }

  async loginUser(loginDto: LoginDto) {
    const { email, password, userType } = loginDto;

    let user: any;
    let role: UserRole;

    if (userType === 'company') {
      user = await this.companyModel.findOne({ email });
      role = UserRole.COMPANY;
    } else {
      user = await this.userModel.findOne({ email });
      role = UserRole.USER;
    }

    if (!user) {
      throw new UnauthorizedException('Invalid email or password');
    }

    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid email or password');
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
        role: UserRole.COMPANY,
        token,
      };
    }

    return {
      id: user._id,
      email: user.email,
      fullName: user.fullName,
      role: UserRole.USER,
      token,
    };
  }

  private generateToken(userId: any, role: UserRole): string {
    const payload = { sub: userId, role };
    return this.jwtService.sign(payload);
  }

  async validateToken(token: string) {
    try {
      return this.jwtService.verify(token);
    } catch (error) {
      throw new UnauthorizedException('Invalid token');
    }
  }

  async getUserByEmail(email: string) {
    return this.userModel.findOne({ email });
  }

  async getCompanyByEmail(email: string) {
    return this.companyModel.findOne({ email });
  }
}
