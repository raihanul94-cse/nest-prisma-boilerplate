import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Controller, Get, UseGuards } from '@nestjs/common';
import { PermissionService } from './permission.service';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard';
import { PermissionsGuard } from 'src/common/guards/permissions.guard';
import { Permission } from 'src/common/decorators/permission.decorator';

@ApiTags('Permission')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('/permissions')
export class PermissionController {
  constructor(private readonly service: PermissionService) {}

  @Permission('permission-list')
  @Get()
  listPermissions() {
    return this.service.listPermissions();
  }
}
