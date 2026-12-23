import { Entity, Property } from '@mikro-orm/decorators/legacy';
import { BaseAuditEntity } from '../../common/entities/base-audit.entity';

@Entity({ tableName: 'role' })
export class Role extends BaseAuditEntity {
  @Property({ unique: true,type: String })
  role_code!: string; // e.g. 'ADMIN', 'USER', 'MANAGER'

  @Property({type: String})
  name!: string;

  @Property({ type: 'json', nullable: true })
  role_privilege?: Record<string, string[]> | null;
  // Example: { "user": ["read", "create", "update"], "scrap_fact": ["read"] }
}