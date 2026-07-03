import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';

/**
 * TenantGuard — reads x-tenant-id from request headers.
 * In production this would validate a JWT; here it's a stub that
 * enforces the header is always present so every query is scoped.
 */
@Injectable()
export class TenantGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const req = context.switchToHttp().getRequest();
    const tenantId = req.headers['x-tenant-id'];

    if (!tenantId) {
      throw new UnauthorizedException(
        'Missing x-tenant-id header. Pass your tenant ID to identify yourself.',
      );
    }

    // Attach to request so controllers and services can read it
    req.tenantId = tenantId;
    return true;
  }
}
