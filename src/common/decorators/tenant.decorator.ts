import { createParamDecorator, ExecutionContext } from '@nestjs/common';

/**
 * @TenantId() decorator — pulls tenantId injected by TenantGuard
 * off the request object. Use it in any controller param:
 *   async myMethod(@TenantId() tenantId: string)
 */
export const TenantId = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext): string => {
    const request = ctx.switchToHttp().getRequest();
    return request.tenantId;
  },
);
