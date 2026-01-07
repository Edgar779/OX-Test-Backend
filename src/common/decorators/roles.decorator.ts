import { SetMetadata } from '@nestjs/common';

export const Roles = (...roles: string[]) => SetMetadata('roles', roles);

export const AdminOnly = () => Roles('admin');
export const ManagerOnly = () => Roles('manager');