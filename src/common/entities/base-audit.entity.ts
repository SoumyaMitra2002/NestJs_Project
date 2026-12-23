import { PrimaryKey, Property } from '@mikro-orm/decorators/legacy';
import { randomUUID } from 'node:crypto';

export abstract class BaseAuditEntity {
  @PrimaryKey({ type: 'uuid' })
  id: string = randomUUID();

  @Property({ type: 'boolean', default: true })
  is_active: boolean = true;

  @Property({ type: 'boolean', default: false })
  is_deleted: boolean = false;

  @Property({ type: 'timestamp', onCreate: () => new Date() })
  created_at: Date = new Date();

  @Property({ type: 'timestamp', onUpdate: () => new Date() })
  updated_at: Date = new Date();

  @Property({ type: 'uuid' })
  created_by!: string;

  @Property({ type: 'uuid', nullable: true })
  updated_by?: string | null;
}
