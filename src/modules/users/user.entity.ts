import { Entity, ManyToOne, Property } from '@mikro-orm/decorators/legacy';
import { BaseAuditEntity } from '../../common/entities/base-audit.entity';
import { Role } from '../roles/role.entity';

@Entity({ tableName: 'users' }) // Avoid 'user' because it's a reserved keyword in Postgres
export class User extends BaseAuditEntity {
  @Property({ type: String })
  name!: string;

  @Property({ unique: true, type: String })
  email!: string;

  @Property({ hidden: true, type: String }) // Prevents password from being returned in JSON responses
  password!: string;

  @ManyToOne(() => Role, { nullable: true })
  role?: Role | null;

  // For Reset Password (Forgot Password flow)
  @Property({ nullable: true, hidden: true, type: String })
  reset_token?: string | null;

  @Property({ type: 'timestamp', nullable: true, hidden: true })
  reset_token_expires_at?: Date | null;
}
