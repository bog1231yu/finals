import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Job, JobDocument, JobStatus } from './schemas/job.schema';
import { CreateJobDto, UpdateJobDto, FilterJobsDto } from './dto/create-job.dto';

@Injectable()
export class JobsService {
  constructor(@InjectModel(Job.name) private jobModel: Model<JobDocument>) {}

  async createJob(companyId: string, createJobDto: CreateJobDto) {
    const job = await this.jobModel.create({
      ...createJobDto,
      company: companyId,
      status: JobStatus.PENDING,
    });
    return job.populate('company');
  }

  async findById(id: string) {
    const job = await this.jobModel
      .findById(id)
      .populate('company', '-password')
      .populate('approvedBy', '-password');
    
    if (!job) {
      throw new NotFoundException('Job not found');
    }
    return job;
  }

  async findApprovedJobs(filters: Partial<FilterJobsDto> = {}) {
    const query: any = { status: JobStatus.APPROVED, isClosed: false };

    if (filters.search) {
      query.$text = { $search: filters.search };
    }
    if (filters.category) {
      query.category = filters.category;
    }
    if (filters.location) {
      query.location = { $regex: filters.location, $options: 'i' };
    }
    if (filters.minSalary) {
      query.minSalary = { $gte: filters.minSalary };
    }
    if (filters.maxSalary) {
      query.maxSalary = { $lte: filters.maxSalary };
    }

    const skip = filters.skip || 0;
    const limit = filters.limit || 10;

    const jobs = await this.jobModel
      .find(query)
      .populate('company', '-password')
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    const total = await this.jobModel.countDocuments(query);

    return { jobs, total };
  }

  async findJobsByCompany(companyId: string, skip: number = 0, limit: number = 10) {
    const jobs = await this.jobModel
      .find({ company: companyId })
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    const total = await this.jobModel.countDocuments({ company: companyId });

    return { jobs, total };
  }

  async findPendingJobs(skip: number = 0, limit: number = 10) {
    const jobs = await this.jobModel
      .find({ status: JobStatus.PENDING })
      .populate('company', '-password')
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    const total = await this.jobModel.countDocuments({ status: JobStatus.PENDING });

    return { jobs, total };
  }

  async updateJob(id: string, companyId: string, updateJobDto: UpdateJobDto) {
    const job = await this.jobModel.findById(id);
    if (!job) {
      throw new NotFoundException('Job not found');
    }

    if (job.company.toString() !== companyId) {
      throw new BadRequestException('You can only update your own jobs');
    }

    Object.assign(job, updateJobDto);
    return job.save();
  }

  async deleteJob(id: string, companyId: string) {
    const job = await this.jobModel.findById(id);
    if (!job) {
      throw new NotFoundException('Job not found');
    }

    if (job.company.toString() !== companyId) {
      throw new BadRequestException('You can only delete your own jobs');
    }

    return this.jobModel.findByIdAndDelete(id);
  }

  async approveJob(id: string, approvedBy: string) {
    const job = await this.jobModel.findByIdAndUpdate(
      id,
      {
        status: JobStatus.APPROVED,
        approvedBy,
        approvedAt: new Date(),
      },
      { new: true },
    );

    if (!job) {
      throw new NotFoundException('Job not found');
    }
    return job;
  }

  async rejectJob(id: string, rejectionReason: string) {
    const job = await this.jobModel.findByIdAndUpdate(
      id,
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

  async closeJob(id: string) {
    const job = await this.jobModel.findByIdAndUpdate(
      id,
      {
        isClosed: true,
        closedAt: new Date(),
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

  async increaseApplicantCount(jobId: string) {
    return this.jobModel.findByIdAndUpdate(
      jobId,
      { $inc: { applicantCount: 1 } },
      { new: true },
    );
  }
}
