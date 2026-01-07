import { Controller, Get, Query, UseGuards, Req } from '@nestjs/common';
import { ProductsService } from './products.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { ManagerOnly } from '../common/decorators/roles.decorator';
import { ApiBearerAuth } from '@nestjs/swagger';

@Controller('products')
@ApiBearerAuth('JWT-auth')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}
  /** Get all products by page and size */
  @Get()
  @ManagerOnly()
  async findAll(
    @Req() req,
    @Query('page') page: number,
    @Query('size') size: number,
  ) {
    return this.productsService.getProducts(
      req.user.userId,
      page || 1,
      size || 10,
    );
  }
}
