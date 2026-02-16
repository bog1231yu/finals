import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  Patch,
  Query,
  UseGuards,
  Request,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { JobsService } from './jobs.service';
import { CreateJobDto, FilterJobsDto, UpdateJobDto } from './dto/create-job.dto';

@Controller('jobs')
export class JobsController {
  constructor(private jobsService: JobsService) {}

  @Post()
  @UseGuards(AuthGuard('jwt'))
  async createJob(@Request() req: any, @Body() createJobDto: CreateJobDto) {
    return this.jobsService.createJob(req.user._id, createJobDto);
  }

  @Get('approved')
  async getApprovedJobs(@Query() filters: FilterJobsDto) {
    return this.jobsService.findApprovedJobs(filters);
  }

  @Get('company/:companyId')
  async getJobsByCompany(@Param('companyId') companyId: string) {
    return this.jobsService.findJobsByCompany(companyId, 0, 100);
  }

  @Get('my-jobs')
  @UseGuards(AuthGuard('jwt'))
  async getMyJobs(@Request() req: any) {
    return this.jobsService.findJobsByCompany(req.user._id, 0, 100);
  }

  @Get(':id')
  async getJobById(@Param('id') id: string) {
    return this.jobsService.findById(id);
  }

  @Patch(':id')
  @UseGuards(AuthGuard('jwt'))
  async updateJob(
    @Param('id') id: string,
    @Request() req: any,
    @Body() updateJobDto: UpdateJobDto,
  ) {
    return this.jobsService.updateJob(id, req.user._id, updateJobDto);
  }

  @Delete(':id')
  @UseGuards(AuthGuard('jwt'))
  async deleteJob(@Param('id') id: string, @Request() req: any) {
    return this.jobsService.deleteJob(id, req.user._id);
  }

  @Get()
  async getAllJobs() {
    return this.jobsService.getAllJobs(0, 100);
  }
}
