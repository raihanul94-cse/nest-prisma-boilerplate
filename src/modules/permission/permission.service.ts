import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/common/prisma/prisma.service';

@Injectable()
export class PermissionService {
  constructor(private prisma: PrismaService) {}

  listPermissions() {
    return this.prisma.permission.findMany({
      select: {
        id: true,
        display_name: true,
      },
    });
  }
}
