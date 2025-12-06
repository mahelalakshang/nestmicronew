import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { UserDocument } from './models/user.schema';

const getCurrentUserByCOntext = (context: ExecutionContext): UserDocument => {
  const request = context.switchToHttp().getRequest();
  return request.user;
};

export const CurrentUser = createParamDecorator(
  (_data: unknown, context: ExecutionContext) =>
    getCurrentUserByCOntext(context),
);
