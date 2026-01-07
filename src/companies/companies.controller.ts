import {
  Controller,
  Post,
  Delete,
  Body,
  Param,
  UseGuards,
  Req,
  HttpException,
} from '@nestjs/common';
import { CompaniesService } from './companies.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { AdminOnly, Roles } from '../common/decorators/roles.decorator';
import { ApiBearerAuth } from '@nestjs/swagger';
import { RegisterCompanyDto } from './dto/create.dto';

@ApiBearerAuth('JWT-auth') // <- обязательно идентификатор тот же, что в main.ts
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('companies')
export class CompaniesController {
  constructor(private readonly companiesService: CompaniesService) {}

  @Post('register')
  @Roles('manager', 'admin')
  async register(@Req() req, @Body() body: RegisterCompanyDto) {
    return this.companiesService.registerCompany(
      body.token,
      body.subdomain,
      req.user.userId,
    );
  }

  @Delete(':id')
  @AdminOnly()
  async remove(@Req() req, @Param('id') id: string) {
    return this.companiesService.deleteCompany(+id, req.user.userId);
  }
}
