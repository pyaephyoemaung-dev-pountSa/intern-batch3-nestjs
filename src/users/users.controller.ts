import { Controller, Get } from '@nestjs/common';

@Controller('users')
export class UsersController {
  @Get(':id')
  findOne() { 
    return 'This action returns a user by id'
  }
  @Get('me')
  findMe() {
    return 'This action returns the current user'
  }
}
