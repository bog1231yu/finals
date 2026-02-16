import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Company, CompanyDocument, CompanyStatus } from './schemas/company.schema';
import { UpdateCompanyDto } from './dto/create-company.dto';

@Injectable()
export class CompaniesService {
  constructor(
    @InjectModel(Company.name) private companyModel: Model<CompanyDocument>,
  ) {}

  async findById(id: string): Promise<CompanyDocument> {
    const company = await this.companyModel.findById(id).select('-password');
    if (!company) {
      throw new NotFoundException('Company not found');
    }
    return company;
  }

  async findByEmail(email: string): Promise<CompanyDocument | null> {
    return this.companyModel.findOne({ email });
  }

  async findApprovedCompanies(skip: number = 0, limit: number = 10) {
    return this.companyModel
      .find({ status: CompanyStatus.APPROVED, isActive: true })
      .select('-password')
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });
  }

  async findPendingCompanies(skip: number = 0, limit: number = 10) {
    return this.companyModel
      .find({ status: CompanyStatus.PENDING })
      .select('-password')
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });
  }

  async updateProfile(id: string, updateCompanyDto: UpdateCompanyDto) {
    const company = await this.companyModel
      .findByIdAndUpdate(id, updateCompanyDto, { new: true })
      .select('-password');

    if (!company) {
      throw new NotFoundException('Company not found');
    }
    return company;
  }

  async approveCompany(id: string, approvedBy: string) {
    const company = await this.companyModel.findByIdAndUpdate(
      id,
      {
        status: CompanyStatus.APPROVED,
        approvedBy,
        approvedAt: new Date(),
      },
      { new: true },
    );

    if (!company) {
      throw new NotFoundException('Company not found');
    }
    return company;
  }

  async rejectCompany(id: string, rejectionReason: string) {
    const company = await this.companyModel.findByIdAndUpdate(
      id,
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

  async banCompany(id: string) {
    const company = await this.companyModel.findByIdAndUpdate(
      id,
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
    return this.companyModel
      .find()
      .select('-password')
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });
  }

  async getCompanyStats(companyId: string) {
    const company = await this.findById(companyId);
    if (!company) {
      throw new NotFoundException('Company not found');
    }
    return company;
  }
}
