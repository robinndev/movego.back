import { Controller, Post, Body, Get, Param } from '@nestjs/common';
import { CreateUserDto } from '../application/dto/create-user.dto';
import { CreateUserUseCase } from '../application/create-user.use-case';
import { GetUserByIdUseCase } from '../application/get-user.user-case';
import { verifyUser } from '../application/dto/user.dto';
import { VerifyUserUseCase } from '../application/verify-user.user-case';

@Controller('user')
export class UserController {
  constructor(
    private readonly createUserUseCase: CreateUserUseCase,
    private readonly getUserByIdUseCase: GetUserByIdUseCase,
    private readonly verifyUserUseCase: VerifyUserUseCase,
  ) {}

  @Post()
  async create(@Body() dto: CreateUserDto) {
    return await this.createUserUseCase.execute(dto);
  }

  @Get('get-by-id/:id')
  async getUserById(@Param('id') id: string) {
    return this.getUserByIdUseCase.execute(id);
  }

  @Post('verify')
  async verifyAndCreateUser(
    @Body() body: { token: string },
  ): Promise<verifyUser> {
    return await this.verifyUserUseCase.execute(body.token);
  }
}
