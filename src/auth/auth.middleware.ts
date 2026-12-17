import { Injectable, NestMiddleware, UnauthorizedException } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { NextFunction, Request, Response } from 'express';

@Injectable()
export class AuthMiddleware implements NestMiddleware {
  constructor(private readonly authServices : AuthService){}
  async use(req: Request, res: Response, next: NextFunction) {
    const user = await this.authServices.verify(req.headers.authorization);
    if (!user) throw new UnauthorizedException();
    req['user'] = user;
    next();
  }
}
