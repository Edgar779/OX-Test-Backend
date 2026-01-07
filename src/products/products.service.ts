import { Injectable, HttpException } from '@nestjs/common';
import { prisma } from '../prisma';
import axios from 'axios';

@Injectable()
export class ProductsService {
  async getProducts(userId: number, page = 1, size = 10) {
    if (size > 20)
      throw new HttpException('Size cannot be greater than 20', 400);

    // Take the first company of the user
    const userCompany = await prisma.userCompany.findFirst({
      where: { userId },
    });
    if (!userCompany) throw new HttpException('No company assigned', 404);

    const company = await prisma.company.findUnique({
      where: { id: userCompany.companyId },
    });
    if (!company) throw new HttpException('Company not found', 404);

    const response = await axios.get(
      `https://${company.subdomain}.ox-sys.com/variations`,
      {
        headers: { Authorization: `Bearer ${company.token}` },
        params: { page, size },
      },
    );

    return response.data;
  }
}