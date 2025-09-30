import { createParamDecorator } from '@nestjs/common';

export interface Agent {
  id: string;
  email: string;
}

export const User = createParamDecorator((): Agent => {
  // const request = ctx.switchToHttp().getRequest();
  return {
    id: '00000000-0000-0000-0000-000000000002',
    email: 'agente.mock@example.com',
  } as Agent;
});
