import {
  Controller,
  Get,
  Post,
  Patch,
  Param,
  Body,
  UseGuards,
  Request,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { AdminService } from './admin.service';

@Controller('admin')
export class AdminController {
  constructor(private adminService: AdminService) {}

  // Dashboard
  @Get('dashboard')
  @UseGuards(AuthGuard('jwt'))
  async getDashboardStats(@Request() req: any) {
    await this.adminService.verifyAdminAccess(req.user._id);
    return this.adminService.getDashboardStats();
  }

  // Company Management
  @Get('companies/pending')
  @UseGuards(AuthGuard('jwt'))
  async getPendingCompanies(@Request() req: any) {
    await this.adminService.verifyAdminAccess(req.user._id);
    return this.adminService.getPendingCompanies();
  }

  @Get('companies')
  @UseGuards(AuthGuard('jwt'))
  async getAllCompanies(@Request() req: any) {
    await this.adminService.verifyAdminAccess(req.user._id);
    return this.adminService.getAllCompanies();
  }

  @Post('companies/:id/approve')
  @UseGuards(AuthGuard('jwt'))
  async approveCompany(@Request() req: any, @Param('id') id: string) {
    return this.adminService.approveCompany(id, req.user._id);
  }

  @Post('companies/:id/reject')
  @UseGuards(AuthGuard('jwt'))
  async rejectCompany(
    @Request() req: any,
    @Param('id') id: string,
    @Body() body: { rejectionReason: string },
  ) {
    return this.adminService.rejectCompany(id, body.rejectionReason, req.user._id);
  }

  @Post('companies/:id/ban')
  @UseGuards(AuthGuard('jwt'))
  async banCompany(@Request() req: any, @Param('id') id: string) {
    return this.adminService.banCompany(id, req.user._id);
  }

  // Job Management
  @Get('jobs/pending')
  @UseGuards(AuthGuard('jwt'))
  async getPendingJobs(@Request() req: any) {
    await this.adminService.verifyAdminAccess(req.user._id);
    return this.adminService.getPendingJobs();
  }

  @Get('jobs')
  @UseGuards(AuthGuard('jwt'))
  async getAllJobs(@Request() req: any) {
    await this.adminService.verifyAdminAccess(req.user._id);
    return this.adminService.getAllJobs();
  }

  @Post('jobs/:id/approve')
  @UseGuards(AuthGuard('jwt'))
  async approveJob(@Request() req: any, @Param('id') id: string) {
    return this.adminService.approveJob(id, req.user._id);
  }

  @Post('jobs/:id/reject')
  @UseGuards(AuthGuard('jwt'))
  async rejectJob(
    @Request() req: any,
    @Param('id') id: string,
    @Body() body: { rejectionReason: string },
  ) {
    return this.adminService.rejectJob(id, body.rejectionReason, req.user._id);
  }
}
