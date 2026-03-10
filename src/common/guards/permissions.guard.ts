import {
  CanActivate,
  ExecutionContext,
  Injectable,
  ForbiddenException,
  Inject,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Cache } from 'cache-manager';

@Injectable()
export class PermissionsGuard implements CanActivate {
  constructor(
    private reflector: Reflector,
    @Inject(CACHE_MANAGER) private cacheManager: Cache,
  ) { }

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const requiredPermission = this.reflector.getAllAndOverride<string>(
      'permission',
      [context.getHandler(), context.getClass()],
    );

    if (!requiredPermission) return true;

    const request = context.switchToHttp().getRequest();
    const user = request.user;

    if (!user || !user.user_id) {
      throw new ForbiddenException('User not authenticated');
    }

    // Fetch user's live permissions from Redis
    const userPermissions = await this.cacheManager.get<string[]>(
      `user:${user.user_id}:permissions`
    );

    if (!userPermissions || !userPermissions.includes(requiredPermission)) {
      throw new ForbiddenException('Permission denied');
    }

    return true;
  }
}
