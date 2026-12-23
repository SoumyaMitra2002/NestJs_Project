import { User } from '../users/user.entity';
import { LoginDto, RegisterDto } from './dto/auth.dto';
import { IAuthRepository } from './interface/auth.repository.interface';
import { InjectRepository } from '@mikro-orm/nestjs';
import * as bcrypt from 'bcrypt';
import { Role } from '../roles/role.entity';
import { EntityManager } from '@mikro-orm/sql';
import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthRepository implements IAuthRepository {
  constructor(
    @InjectRepository(User)
    private readonly em: EntityManager,
    private readonly jwt: JwtService,
  ) {}
  async register(dto: RegisterDto): Promise<User> {
    const existing = await this.em.findOne(User, {
      email: dto.email,
    });
    if (existing) {
      throw new ConflictException('Email is already registered');
    }
    const defaultRole = await this.em.findOne(Role, { role_code: 'USER' });

    const hashedPassword = await bcrypt.hash(dto.password, 10);

    const user = this.em.create(User, {
      name: dto.name,
      email: dto.email,
      password: hashedPassword,
      role: defaultRole,
      created_by: '00000000-0000-0000-0000-000000000000', // System UUID for self-registration
      is_active: true,
      is_deleted: false,
      created_at: new Date(),
      updated_at: new Date(),
    });

    this.em.persist(user);
    await this.em.flush();
    return user;
  }

  async logic(dto: LoginDto): Promise<{
    access_token: string;
    user: { id: string; name: string; email: string; role?: string };
  }> {
    const user = await this.em.findOne(User, {
      email: dto.email,
      is_active: true,
      is_deleted: false,
    });
    if (!user) {
      throw new UnauthorizedException('Invalid email or password');
    }
    const isMatch = bcrypt.compare(dto.password, user.password);

    if (!isMatch) {
      throw new UnauthorizedException('Invalid email or password');
    }

    const payload = {
      id: user.id,
      email: user.email,
      role: user.role?.role_code ?? undefined,
    };

    return {
      access_token: this.jwt.sign(payload),
      user: {
        email: user.email,
        id: user.email,
        name: user.name,
        role: user.role?.role_code ?? undefined,
      },
    };
  }
}
