import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Ticket } from './ticket.entity';
import { TicketComment } from './ticket-comment.entity';

export enum UserRole {
  REQUESTER = 'REQUESTER',
  AGENT = 'AGENT',
  ADMIN = 'ADMIN',
  MANAGER = 'MANAGER',
}

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column({ unique: true })
  email: string;

  @Column({ select: false })
  password: string;

  @Column({ type: 'enum', enum: UserRole, default: UserRole.REQUESTER })
  role: UserRole;

  @OneToMany(() => Ticket, (ticket) => ticket.requester)
  requestedTickets: Ticket[];

  @OneToMany(() => Ticket, (ticket) => ticket.assignedTo)
  assignedTickets: Ticket[];
  @OneToMany(() => TicketComment, (comment) => comment.author)
  comments: TicketComment[];
}
