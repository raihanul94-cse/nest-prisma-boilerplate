import * as bcrypt from 'bcrypt';
import { PrismaClient, Status } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  await createDefaultPermissions();
  await createSuperAdminRole();
  await createSuperAdmin();
}

async function createDefaultPermissions() {
  const permissions = [
    ...buildPermission('role'),
    ...buildPermission('user'),
  ];

  for (const permission of permissions) {
    await prisma.permission.upsert({
      where: { name: permission.name, module: permission.module },
      update: {},
      create: permission,
    });
  }
}

async function createSuperAdminRole() {
  const superAdminRole = await prisma.role.upsert({
    where: { name: 'super-admin' },
    update: {},
    create: {
      name: 'super-admin',
      display_name: 'Super Admin',
      description: 'Super admin with all access',
      custom: false,
      editable: false,
    },
  });

  const superAdminPermissions = [
    ...buildPermissionName('role'),
    ...buildPermissionName('user'),
  ];

  await syncPermissions(superAdminRole.id, superAdminPermissions);
}

async function createSuperAdmin() {
  const password = await bcrypt.hash('SuperAdmin123!', 10);

  const superAdminUser = await prisma.user.upsert({
    where: { email: 'superadmin@boilerplate.com' },
    update: {},
    create: {
      email: 'superadmin@boilerplate.com',
      first_name: 'Super',
      last_name: 'Admin',
      password,
      status: Status.ACTIVE,
    },
  });

  const superAdminRoles = ['super-admin'];

  await syncRoles(superAdminUser.id, superAdminRoles);
}

async function syncPermissions(roleId: string, permissionNames: string[]) {
  const permissions = await prisma.permission.findMany({
    where: { name: { in: permissionNames } },
    select: { id: true },
  });

  await prisma.role_permission.createMany({
    data: permissions.map((p) => ({
      role_id: roleId,
      permission_id: p.id,
    })),
    skipDuplicates: true,
  });
}

async function syncRoles(userId: string, roleNames: string[]) {
  const roles = await prisma.role.findMany({
    where: { name: { in: roleNames } },
    select: { id: true },
  });

  await prisma.user_role.createMany({
    data: roles.map((r) => ({
      user_id: userId,
      role_id: r.id,
    })),
    skipDuplicates: true,
  });
}

type PermissionAction =
  | 'list'
  | 'view'
  | 'create'
  | 'edit'
  | 'delete'
  | 'restore'
  | 'force-delete';

type Permission = {
  name: string;
  display_name: string;
  description: string;
  module: string;
};

function buildPermissionName(
  module: string,
  actions: PermissionAction[] = [
    'list',
    'view',
    'create',
    'edit',
    'delete',
    'restore',
    'force-delete',
  ],
) {
  return actions.map((action) => `${module}-${action}`);
}

function buildPermission(
  module: string,
  actions: PermissionAction[] = [
    'list',
    'view',
    'create',
    'edit',
    'delete',
    'restore',
    'force-delete',
  ],
): Permission[] {
  return actions.map((action) => ({
    name: `${module}-${action}`,
    display_name: `${module}-${action}`
      .replace('-', ' ')
      .replace(/\b\w/g, (c) => c.toUpperCase()),
    description: `Can ${action.replace('-', ' ')} ${module.replace('-', ' ')}`,
    module,
  }));
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
