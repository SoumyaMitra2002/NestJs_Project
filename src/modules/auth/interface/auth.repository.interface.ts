import { User } from '../../users/user.entity';
import { LoginDto, RegisterDto } from '../dto/auth.dto';

export interface IAuthRepository {
  register(dto: RegisterDto): Promise<User>;
  logic(dto: LoginDto): Promise<{
    access_token: string;
    user: { id: string; name: string; email: string; role?: string };
  }>;
}
