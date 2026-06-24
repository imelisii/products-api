import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common";
import { envs } from "../envs";

@Injectable()
export class UseAdminKeyGuard implements CanActivate {

    canActivate(context: ExecutionContext): boolean {
        const request = context.switchToHttp().getRequest();
        const adminKey = request.headers['x-admin-key'];
        if (!adminKey || adminKey !== envs.adminKey) {
            throw new UnauthorizedException('Invalid admin key');
        }
        return true;
    }
}