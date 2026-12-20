import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { Observable } from 'rxjs';

@Injectable()
export class StaffGuard implements CanActivate {
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    const request = context.switchToHttp().getRequest();
    const staffKey = request.headers['x-staff-key'];
    if (staffKey !== 'staff-secret-key') {
      throw new ForbiddenException('Access denied: Invalid staff key');
    }
    return true;
  }
}
