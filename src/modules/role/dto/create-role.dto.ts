import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsOptional, IsArray } from 'class-validator';

export class CreateRoleDto {
  @ApiProperty({ description: 'Role name', example: 'manager' })
  @IsNotEmpty()
  @IsString()
  name: string;

  @ApiProperty({ description: 'Role display name', example: 'Manager' })
  @IsNotEmpty()
  @IsString()
  display_name: string;

  @ApiProperty({ description: 'Role description', example: 'Manage organization' })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ description: 'Role permission ids' })
  @IsNotEmpty()
  @IsArray()
  permission_ids: string[];
}
