const { Controller, Inject } = require('@nestjs/common');
import { Body, Post } from '@nestjs/common';
import { IAuthService } from './interface/auth.service.interface';
import { ApiTags } from '@nestjs/swagger';
import { LoginDto, RegisterDto } from './dto/auth.dto';
import { AUTH_SERVICE } from '../../utils/contants';

@ApiTags('User')
@Controller('user')
export class AuthController {
  constructor(
    @Inject(AUTH_SERVICE)
    private readonly authService: IAuthService,
  ) {}

  @Post('/register')
  register(@Body() dto: RegisterDto) {
    return this.authService.register(dto);
  }

  @Post('/login')
  login(@Body() dto: LoginDto) {
    return this.authService.login(dto);
  }
}
