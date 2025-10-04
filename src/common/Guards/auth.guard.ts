
import { CanActivate, ExecutionContext, Injectable, NotFoundException, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { Request } from "express";
import { Observable } from "rxjs";
import { TokenService } from "../service/token.service";
import { Reflector } from "@nestjs/core";
import { Auth } from "../Decorator/public.decorator";

@Injectable()
export class AuthGuard implements CanActivate {
    constructor(
        private tokenService: TokenService,
        private readonly reflector: Reflector
    ) { }

    async canActivate(context: ExecutionContext): Promise<boolean> {

        const request = this.getRequest(context);
        const authorization = this.getAuthorization(context)

        const publicValue = this.reflector.getAllAndMerge(Auth,
            [
                context.getHandler(),
                context.getClass()
            ]
        )
        if (publicValue[0] == 'public') {
            return true
        }
        if(publicValue[0] == 'teacher') {
            const user = await this.tokenService.decodeTokenTeacher(authorization)
            request.user = user;
            return true;
        }

        if(publicValue[0] == 'student') {
            const user = await this.tokenService.decodeTokenStudent(authorization)
            request.user = user;
            return true;
        }

        return false;
        
    }
    private getAuthorization(context: ExecutionContext) {
        switch (context['contextType']) {
            case 'http':
                return context.switchToHttp().getRequest().headers.authorization
            case 'ws':
                return context.switchToWs().getClient().handshake?.headers?.authorization ||
                    context.switchToWs().getClient().handshake?.auth?.authorization

        }
    }

    private getRequest(context: ExecutionContext) {
        switch (context['contextType']) {
            case 'http':
                return context.switchToHttp().getRequest()
            case 'ws':
                return context.switchToWs().getClient()
        }
    }

}