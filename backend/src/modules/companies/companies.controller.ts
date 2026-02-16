import {
  Controller,
  Get,
  Body,
  Patch,
  Param,
  UseGuards,
  Request,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { CompaniesService } from './companies.service';
import { UpdateCompanyDto } from './dto/create-company.dto';

@Controller('companies')
export class CompaniesController {
  constructor(private companiesService: CompaniesService) {}

  @Get('profile')
  @UseGuards(AuthGuard('jwt'))
  async getProfile(@Request() req: any) {
    return this.companiesService.findById(req.user._id);
  }

  @Patch('profile')
  @UseGuards(AuthGuard('jwt'))
  async updateProfile(@Request() req: any, @Body() updateCompanyDto: UpdateCompanyDto) {
    return this.companiesService.updateProfile(req.user._id, updateCompanyDto);
  }

  @Get('approved')
  async getApprovedCompanies() {
    return this.companiesService.findApprovedCompanies(0, 100);
  }

  @Get(':id')
  async getCompanyById(@Param('id') id: string) {
    return this.companiesService.findById(id);
  }

  @Get()
  async getAllCompanies() {
    return this.companiesService.getAllCompanies(0, 100);
  }
}
