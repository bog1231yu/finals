import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Patch,
  Delete,
  UseGuards,
  Request,
  UseInterceptors,
  UploadedFile,
  BadRequestException,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { AuthGuard } from '@nestjs/passport';
import { ApplicationsService } from './applications.service';
import { CreateApplicationDto, UpdateApplicationStatusDto } from './dto/create-application.dto';

@Controller('applications')
export class ApplicationsController {
  constructor(private applicationsService: ApplicationsService) {}

  @Post()
  @UseGuards(AuthGuard('jwt'))
  @UseInterceptors(FileInterceptor('cv'))
  async applyToJob(
    @Request() req: any,
    @Body() createApplicationDto: CreateApplicationDto,
    @UploadedFile() cvFile: any,
  ) {
    if (!cvFile) {
      throw new BadRequestException('CV file is required');
    }

    // Validate file type
    if (!cvFile.mimetype.includes('pdf') && !cvFile.mimetype.includes('word')) {
      throw new BadRequestException('Only PDF and Word documents are allowed');
    }

    return this.applicationsService.applyToJob(req.user._id, createApplicationDto, cvFile);
  }

  @Get('my-applications')
  @UseGuards(AuthGuard('jwt'))
  async getMyApplications(@Request() req: any) {
    return this.applicationsService.getApplicationsByUser(req.user._id);
  }

  @Get('job/:jobId')
  @UseGuards(AuthGuard('jwt'))
  async getApplicationsByJob(@Request() req: any, @Param('jobId') jobId: string) {
    return this.applicationsService.getApplicationsByJob(jobId, req.user._id);
  }

  @Get('company/all')
  @UseGuards(AuthGuard('jwt'))
  async getApplicationsByCompany(@Request() req: any) {
    return this.applicationsService.getApplicationsByCompany(req.user._id);
  }

  @Get(':id')
  async getApplicationById(@Param('id') id: string) {
    return this.applicationsService.getApplicationById(id);
  }

  @Patch(':id/status')
  @UseGuards(AuthGuard('jwt'))
  async updateApplicationStatus(
    @Request() req: any,
    @Param('id') id: string,
    @Body() updateApplicationStatusDto: UpdateApplicationStatusDto,
  ) {
    return this.applicationsService.updateApplicationStatus(
      id,
      req.user._id,
      updateApplicationStatusDto,
    );
  }

  @Get(':id/cv-download')
  @UseGuards(AuthGuard('jwt'))
  async getCvDownloadUrl(@Request() req: any, @Param('id') id: string) {
    const url = await this.applicationsService.getCvDownloadUrl(id, req.user._id);
    return { url };
  }

  @Delete(':id')
  @UseGuards(AuthGuard('jwt'))
  async withdrawApplication(@Request() req: any, @Param('id') id: string) {
    return this.applicationsService.withdrawApplication(id, req.user._id);
  }

  @Get('stats')
  @UseGuards(AuthGuard('jwt'))
  async getStats(@Request() req: any) {
    return this.applicationsService.getApplicationStats(req.user._id);
  }
}
