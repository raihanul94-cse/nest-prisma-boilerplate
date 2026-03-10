import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { CreateRoleDto } from './dto/create-role.dto';
import { RoleService } from './role.service';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard';
import { PermissionsGuard } from 'src/common/guards/permissions.guard';
import { Permission } from 'src/common/decorators/permission.decorator';
import type { Request } from 'express';
import { UpdateRoleDto } from './dto/update-role.dto';

@ApiTags('Role')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('/roles')
export class RoleController {
  constructor(private readonly service: RoleService) { }

  @Permission('role-create')
  @Post()
  createRole(@Req() req: Request, @Body() body: CreateRoleDto) {
    return this.service.createRole(body);
  }

  @Permission('role-list')
  @Get()
  listRoles(@Req() req: Request) {
    return this.service.listRoles();
  }

  @Permission('role-edit')
  @Patch('/:role_id')
  updateRole(@Param('role_id') id: string, @Body() body: UpdateRoleDto) {
    return this.service.updateRole(id, body);
  }

  @Permission('role-delete')
  @Delete('/:role_id')
  deleteRole(@Req() req: Request, @Param('role_id') id: string) {
    return this.service.deleteRole(id, req.user.user_id);
  }

  @Permission('role-restore')
  @Patch('/:role_id/restore')
  restoreRole(@Param('role_id') id: string) {
    return this.service.restoreRole(id);
  }

  @Permission('role-force-delete')
  @Delete('/:role_id/force')
  forceDeleteRole(@Param('role_id') id: string) {
    return this.service.forceDeleteRole(id);
  }
}
