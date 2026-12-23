import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AUTH_REPOSITORY, AUTH_SERVICE } from '../../utils/contants';
import { AuthService } from './auth.service';
import { AuthRepository } from './auth.repository';
import { MikroOrmModule } from '@mikro-orm/nestjs';
import { User } from '../users/user.entity';
import { Role } from '../roles/role.entity';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [
    MikroOrmModule.forFeature([User, Role]),
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'your-secret-key',
      signOptions: { expiresIn: '1h' },
    }),
  ],
  controllers: [AuthController],
  providers: [
    {
      provide: AUTH_SERVICE,
      useClass: AuthService,
    },
    {
      provide: AUTH_REPOSITORY,
      useClass: AuthRepository,
    },
  ],
  exports: [AUTH_SERVICE, AUTH_REPOSITORY],
})
export class AuthModule {}
