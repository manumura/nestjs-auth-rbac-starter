import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import type { AuthenticatedUserModel } from '../../user/model/authenticated.user.model.js';

export const GetUser = createParamDecorator((_data: unknown, ctx: ExecutionContext): AuthenticatedUserModel => {
  const request = ctx.switchToHttp().getRequest<{ user: AuthenticatedUserModel }>();
  return request.user;
});
