import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/common/prisma/prisma.service';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';

@Injectable()
export class RoleService {
  constructor(private prisma: PrismaService) { }

  createRole(data: CreateRoleDto) {
    return this.prisma.$transaction(async (tx) => {
      const role = tx.role.create({
        data: {
          name: data.name,
          display_name: data.display_name,
          description: data.description,
          custom: true,
          editable: true,
          role_permissions: {
            createMany: {
              data: data.permission_ids.map((permission_id) => ({
                permission_id: permission_id,
              })),
            },
          },
        },
        select: {
          id: true,
          display_name: true,
          role_permissions: {
            select: {
              permission: {
                select: {
                  id: true,
                  display_name: true,
                },
              },
            },
          },
        },
      });

      return role;
    });
  }

  updateRole(id: string, data: UpdateRoleDto) {
    return this.prisma.$transaction(async (tx) => {
      const role = tx.role.update({
        where: { id: id },
        data: {
          display_name: data.display_name,
          description: data.description,
        },
        select: {
          id: true,
          display_name: true,
          role_permissions: {
            select: {
              permission: {
                select: {
                  id: true,
                  display_name: true,
                },
              },
            },
          },
        },
      });

      return role;
    });
  }

  listRoles() {
    return this.prisma.role.findMany({
      select: {
        id: true,
        display_name: true,
        role_permissions: {
          select: {
            permission: {
              select: {
                id: true,
                display_name: true,
              },
            },
          },
        },
      },
    });
  }

  deleteRole(id: string, deleted_by: string) {
    return this.prisma.$transaction(async (tx) => {
      const role = await tx.role.update({
        where: { id: id },
        data: {
          is_deleted: true,
          deleted_at: new Date(),
          deleted_by: deleted_by,
        },
      });

      await tx.role_permission.deleteMany({
        where: { role_id: role.id },
      });

      await tx.user_role.deleteMany({
        where: { role_id: role.id },
      });

      return role;
    });
  }

  restoreRole(id: string) {
    return this.prisma.$transaction(async (tx) => {
      const role = await tx.role.update({
        where: { id: id },
        data: {
          is_deleted: false,
          deleted_at: null,
          deleted_by: null,
        },
      });

      return role;
    });
  }

  forceDeleteRole(id: string) {
    return this.prisma.$transaction(async (tx) => {
      await tx.role_permission.deleteMany({
        where: { role_id: id },
      });

      await tx.user_role.deleteMany({
        where: { role_id: id },
      });
      await tx.role.delete({ where: { id: id } });
    });
  }
}
