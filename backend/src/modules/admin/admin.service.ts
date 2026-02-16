import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ForbiddenException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument, UserRole } from '../users/schemas/user.schema';
import { Company, CompanyDocument, CompanyStatus } from '../companies/schemas/company.schema';
import { Job, JobDocument, JobStatus } from '../jobs/schemas/job.schema';
import { Application, ApplicationDocument } from '../applications/schemas/application.schema';
import { EmailService } from '../../common/services/email.service';

@Injectable()
export class AdminService {
  constructor(
    @InjectModel(User.name) private userModel: Model<UserDocument>,
    @InjectModel(Company.name) private companyModel: Model<CompanyDocument>,
    @InjectModel(Job.name) private jobModel: Model<JobDocument>,
    @InjectModel(Application.name) private applicationModel: Model<ApplicationDocument>,
    private emailService: EmailService,
  ) {}

  async verifyAdminAccess(userId: string) {
    const user = await this.userModel.findById(userId);
    if (!user || user.role !== UserRole.ADMIN) {
      throw new ForbiddenException('You do not have admin access');
    }
    return true;
  }

  // Company Management
  async getPendingCompanies(skip: number = 0, limit: number = 10) {
    const companies = await this.companyModel
      .find({ status: CompanyStatus.PENDING })
      .select('-password')
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    const total = await this.companyModel.countDocuments({
      status: CompanyStatus.PENDING,
    });

    return { companies, total };
  }

  async approveCompany(companyId: string, adminId: string) {
    await this.verifyAdminAccess(adminId);

    const company = await this.companyModel.findByIdAndUpdate(
      companyId,
      {
        status: CompanyStatus.APPROVED,
        approvedBy: adminId,
        approvedAt: new Date(),
      },
      { new: true },
    );

    if (!company) {
      throw new NotFoundException('Company not found');
    }

    // Send approval email
    await this.emailService.sendCompanyApprovalNotification(company.email, company.companyName);

    return company;
  }

  async rejectCompany(companyId: string, rejectionReason: string, adminId: string) {
    await this.verifyAdminAccess(adminId);

    const company = await this.companyModel.findByIdAndUpdate(
      companyId,
      {
        status: CompanyStatus.REJECTED,
        rejectionReason,
      },
      { new: true },
    );

    if (!company) {
      throw new NotFoundException('Company not found');
    }

    return company;
  }

  async banCompany(companyId: string, adminId: string) {
    await this.verifyAdminAccess(adminId);

    const company = await this.companyModel.findByIdAndUpdate(
      companyId,
      {
        status: CompanyStatus.BANNED,
        isActive: false,
      },
      { new: true },
    );

    if (!company) {
      throw new NotFoundException('Company not found');
    }

    return company;
  }

  async getAllCompanies(skip: number = 0, limit: number = 10) {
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
  async getPendingJobs(skip: number = 0, limit: number = 10) {
    const jobs = await this.jobModel
      .find({ status: JobStatus.PENDING })
      .populate('company', '-password')
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    const total = await this.jobModel.countDocuments({ status: JobStatus.PENDING });

    return { jobs, total };
  }

  async approveJob(jobId: string, adminId: string) {
    await this.verifyAdminAccess(adminId);

    const job = await this.jobModel.findByIdAndUpdate(
      jobId,
      {
        status: JobStatus.APPROVED,
        approvedBy: adminId,
        approvedAt: new Date(),
      },
      { new: true },
    );

    if (!job) {
      throw new NotFoundException('Job not found');
    }

    // Send job approval email to company
    const company = await this.companyModel.findById(job.company);
    if (company) {
      await this.emailService.sendJobApprovalNotification(company.email, job.title);
    }

    return job;
  }

  async rejectJob(jobId: string, rejectionReason: string, adminId: string) {
    await this.verifyAdminAccess(adminId);

    const job = await this.jobModel.findByIdAndUpdate(
      jobId,
      {
        status: JobStatus.REJECTED,
        rejectionReason,
      },
      { new: true },
    );

    if (!job) {
      throw new NotFoundException('Job not found');
    }

    return job;
  }

  async getAllJobs(skip: number = 0, limit: number = 10) {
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
    const totalUsers = await this.userModel.countDocuments({ role: UserRole.USER, isActive: true });
    const totalCompanies = await this.companyModel.countDocuments();
    const approvedCompanies = await this.companyModel.countDocuments({
      status: CompanyStatus.APPROVED,
    });
    const pendingCompanies = await this.companyModel.countDocuments({
      status: CompanyStatus.PENDING,
    });
    const totalJobs = await this.jobModel.countDocuments();
    const approvedJobs = await this.jobModel.countDocuments({ status: JobStatus.APPROVED });
    const pendingJobs = await this.jobModel.countDocuments({ status: JobStatus.PENDING });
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

  async createAdminUser(email: string, password: string, fullName: string) {
    const existingUser = await this.userModel.findOne({ email });
    if (existingUser) {
      throw new BadRequestException('User with this email already exists');
    }

    const admin = await this.userModel.create({
      email,
      password,
      fullName,
      role: UserRole.ADMIN,
    });

    return {
      id: admin._id,
      email: admin.email,
      fullName: admin.fullName,
      role: admin.role,
    };
  }
}
