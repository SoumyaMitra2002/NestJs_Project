import { LoginDto, RegisterDto } from '../dto/auth.dto';

export interface IAuthService {
  register(dto: RegisterDto): Promise<{ message: string; userId: string }>;
  login(dto: LoginDto): Promise<{
    access_token: string;
    user: { id: string; name: string; email: string; role?: string };
  }>;
}
