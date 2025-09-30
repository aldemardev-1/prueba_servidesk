import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';
import { User } from './user.entity';
import { Category } from './category.entity';
import { TicketComment } from './ticket-comment.entity';

export enum TicketStatus {
  NEW = 'NEW',
  PENDING = 'PENDING',
  IN_PROGRESS = 'IN_PROGRESS',
  RESOLVED = 'RESOLVED',
  CLOSED = 'CLOSED',
  CANCELLED = 'CANCELLED',
}

export enum TicketPriority {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  URGENT = 'URGENT',
}

@Entity('tickets')
export class Ticket {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  title: string;

  @ManyToOne(() => User, (user) => user.requestedTickets)
  @JoinColumn({ name: 'requesterId' })
  requester: User;

  @Column('uuid')
  requesterId: string;

  @ManyToOne(() => User, (user) => user.assignedTickets, { nullable: true })
  @JoinColumn({ name: 'assignedToId' })
  assignedTo: User | null;

  @Column('uuid', { nullable: true })
  assignedToId: string | null;

  @ManyToOne(() => Category, (category) => category.tickets)
  @JoinColumn({ name: 'categoryId' })
  category: Category;

  @Column('uuid')
  categoryId: string;

  @Column({
    type: 'enum',
    enum: TicketStatus,
    default: TicketStatus.NEW,
    name: 'current_status',
  })
  currentStatus: TicketStatus;
  @Column({
    type: 'enum',
    enum: TicketPriority,
    default: TicketPriority.MEDIUM,
  })
  priority: TicketPriority;
  @Column({ type: 'jsonb', default: {} })
  dynamicFieldsData: Record<string, any>;
  @OneToMany(() => TicketComment, (comment) => comment.ticket)
  comments: TicketComment[];
  @Column({ type: 'timestamp with time zone', nullable: true })
  firstResponseTargetAt: Date | null;
  @Column({ type: 'timestamp with time zone', nullable: true })
  resolutionTargetAt: Date | null;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @Column({ type: 'int', default: 1 })
  version: number;
}
