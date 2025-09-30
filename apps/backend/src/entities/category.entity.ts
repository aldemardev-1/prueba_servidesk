import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  OneToOne,
  JoinColumn,
} from 'typeorm';
import { CategoryField } from './category-field.entity';
import { SLAPolicy } from './sla-policy.entity';
import { Ticket } from './ticket.entity';

@Entity('categories')
export class Category {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  name: string;

  @Column('text', { nullable: true })
  description: string | null;

  @Column({ default: true })
  isActive: boolean;

  @OneToMany(() => CategoryField, (field) => field.category, {
    cascade: ['insert', 'update', 'remove'],
    eager: true,
  })
  fields: CategoryField[];

  @OneToOne(() => SLAPolicy, (policy) => policy.category, {
    cascade: ['insert', 'update', 'remove'],
    eager: true,
  })
  @JoinColumn({ name: 'slaPolicyId' })
  slaPolicy: SLAPolicy;

  @Column('uuid', { nullable: true })
  slaPolicyId: string | null;

  @OneToMany(() => Ticket, (ticket) => ticket.category)
  tickets: Ticket[];
}
