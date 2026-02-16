import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ForbiddenException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Application, ApplicationDocument, ApplicationStatus } from './schemas/application.schema';
import { Job, JobDocument } from '../jobs/schemas/job.schema';
import { Company, CompanyDocument } from '../companies/schemas/company.schema';
import { User, UserDocument } from '../users/schemas/user.schema';
import { CreateApplicationDto, UpdateApplicationStatusDto } from './dto/create-application.dto';
import { EmailService } from '../../common/services/email.service';
import { S3Service } from '../../common/services/s3.service';

@Injectable()
export class ApplicationsService {
  constructor(
    @InjectModel(Application.name) private applicationModel: Model<ApplicationDocument>,
    @InjectModel(Job.name) private jobModel: Model<JobDocument>,
    @InjectModel(Company.name) private companyModel: Model<CompanyDocument>,
    @InjectModel(User.name) private userModel: Model<UserDocument>,
    private emailService: EmailService,
    private s3Service: S3Service,
  ) {}

  async applyToJob(
    userId: string,
    createApplicationDto: CreateApplicationDto,
    cvFile: any,
  ) {
    const { jobId, coverLetter } = createApplicationDto;

    // Check if job exists and is approved
    const job = await this.jobModel.findById(jobId);
    if (!job) {
      throw new NotFoundException('Job not found');
    }

    if (job.status !== 'approved') {
      throw new BadRequestException('Job is not available for applications');
    }

    // Check if user already applied
    const existingApplication = await this.applicationModel.findOne({
      user: userId,
      job: jobId,
    });

    if (existingApplication) {
      throw new BadRequestException('You have already applied for this job');
    }

    // Upload CV to S3
    let cvPath = '';
    if (cvFile) {
      try {
        cvPath = await this.s3Service.uploadFile(cvFile, 'cv');
      } catch (error) {
        throw new BadRequestException('Failed to upload CV');
      }
    }

    // Get user and company details
    const [user, company] = await Promise.all([
      this.userModel.findById(userId),
      this.companyModel.findById(job.company),
    ]);

    if (!user) {
      throw new NotFoundException('User not found');
    }

    if (!company) {
      throw new NotFoundException('Company not found');
    }

    // Create application
    const application = await this.applicationModel.create({
      user: userId,
      job: jobId,
      company: job.company,
      cvPath,
      coverLetter,
      submittedAt: new Date(),
      status: ApplicationStatus.SUBMITTED,
    });

    // Increase applicant count
    await this.jobModel.findByIdAndUpdate(jobId, {
      $inc: { applicantCount: 1 },
    });

    // Send email notification to company
    await this.emailService.sendApplicationNotification(
      company.email,
      company.companyName,
      job.title,
      user.fullName,
      user.email,
    );

    return application.populate(['user', 'job', 'company']);
  }

  async getApplicationsByUser(userId: string, skip: number = 0, limit: number = 10) {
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

  async getApplicationsByJob(jobId: string, companyId: string) {
    // Verify company ownership
    const job = await this.jobModel.findById(jobId);
    if (!job) {
      throw new NotFoundException('Job not found');
    }

    if (job.company.toString() !== companyId) {
      throw new ForbiddenException('You can only view applications for your own jobs');
    }

    const applications = await this.applicationModel
      .find({ job: jobId })
      .populate('user', '-password')
      .sort({ createdAt: -1 });

    return applications;
  }

  async getApplicationsByCompany(companyId: string, skip: number = 0, limit: number = 10) {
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

  async getApplicationById(id: string) {
    const application = await this.applicationModel
      .findById(id)
      .populate('user', '-password')
      .populate('job')
      .populate('company', '-password');

    if (!application) {
      throw new NotFoundException('Application not found');
    }

    return application;
  }

  async updateApplicationStatus(
    id: string,
    companyId: string,
    updateApplicationStatusDto: UpdateApplicationStatusDto,
  ) {
    const application = await this.getApplicationById(id);

    if (application.company._id.toString() !== companyId) {
      throw new ForbiddenException('You can only update applications for your own jobs');
    }

    const updateData: any = {
      status: updateApplicationStatusDto.status,
      isViewed: true,
      viewedAt: new Date(),
    };

    if (updateApplicationStatusDto.reviewNotes) {
      updateData.reviewNotes = updateApplicationStatusDto.reviewNotes;
    }

    if (updateApplicationStatusDto.rejectionReason && updateApplicationStatusDto.status === ApplicationStatus.REJECTED) {
      updateData.rejectionReason = updateApplicationStatusDto.rejectionReason;
      updateData.rejectedAt = new Date();
    }

    if (updateApplicationStatusDto.status === ApplicationStatus.REVIEWED) {
      updateData.reviewedAt = new Date();
    }

    const updated = await this.applicationModel.findByIdAndUpdate(id, updateData, {
      new: true,
    });

    return updated;
  }

  async getApplicationStats(companyId: string) {
    const total = await this.applicationModel.countDocuments({ company: companyId });
    const submitted = await this.applicationModel.countDocuments({
      company: companyId,
      status: ApplicationStatus.SUBMITTED,
    });
    const reviewed = await this.applicationModel.countDocuments({
      company: companyId,
      status: ApplicationStatus.REVIEWED,
    });
    const accepted = await this.applicationModel.countDocuments({
      company: companyId,
      status: ApplicationStatus.ACCEPTED,
    });
    const rejected = await this.applicationModel.countDocuments({
      company: companyId,
      status: ApplicationStatus.REJECTED,
    });

    return { total, submitted, reviewed, accepted, rejected };
  }

  async getCvDownloadUrl(applicationId: string, companyId: string): Promise<string> {
    const application = await this.getApplicationById(applicationId);

    if (application.company._id.toString() !== companyId) {
      throw new ForbiddenException('You can only download CVs from your own applications');
    }

    return this.s3Service.getDownloadUrl(application.cvPath);
  }

  async withdrawApplication(id: string, userId: string) {
    const application = await this.getApplicationById(id);

    if (application.user._id.toString() !== userId) {
      throw new ForbiddenException('You can only withdraw your own applications');
    }

    return this.applicationModel.findByIdAndUpdate(
      id,
      { status: ApplicationStatus.WITHDRAWN },
      { new: true },
    );
  }

  async markAsViewed(id: string, companyId: string) {
    const application = await this.getApplicationById(id);

    if (application.company._id.toString() !== companyId) {
      throw new ForbiddenException('You can only mark your own applications as viewed');
    }

    return this.applicationModel.findByIdAndUpdate(
      id,
      { isViewed: true, viewedAt: new Date() },
      { new: true },
    );
  }
}
