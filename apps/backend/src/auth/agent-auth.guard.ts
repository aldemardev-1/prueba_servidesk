import { Injectable, CanActivate } from '@nestjs/common';

@Injectable()
export class AgentAuthGuard implements CanActivate {
  canActivate(): boolean {
    return true;
  }
}
