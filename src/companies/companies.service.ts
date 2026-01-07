import { Injectable, HttpException } from '@nestjs/common';
import { prisma } from '../prisma';
import axios from 'axios';

@Injectable()
export class CompaniesService {
  async registerCompany(token: string, subdomain: string, userId: number) {
    // Check if the company exists in the database
    let company = await prisma.company.findUnique({ where: { subdomain } });

    // Verify the token with the OX API
    try {
      await axios.get(`https://${subdomain}.ox-sys.com/profile`, {
        headers: { Authorization: `Bearer ${token}` },
      });
    } catch (err) {
      throw new HttpException('Invalid token or subdomain', 400);
    }

    if (!company) {
      company = await prisma.company.create({
        data: {
          subdomain,
          token,
          createdBy: userId,
        },
      });

      // Assign the user the admin role
      await prisma.userCompany.create({
        data: { userId, companyId: company.id, role: 'admin' },
      });
    } else {
      // If the company already exists — add the user as a manager
      await prisma.userCompany.create({
        data: { userId, companyId: company.id, role: 'manager' },
      });
    }

    return company;
  }

  async deleteCompany(companyId: number, userId: number) {
    const company = await prisma.company.findUnique({
      where: { id: companyId },
    });
    if (!company) throw new HttpException('Company not found', 404);
    if (company.createdBy !== userId)
      throw new HttpException('Only admin can delete', 403);

    await prisma.company.delete({ where: { id: companyId } });
    return { message: 'Deleted' };
  }
}
