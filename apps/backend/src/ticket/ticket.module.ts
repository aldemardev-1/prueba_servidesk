import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TicketService } from './ticket.service';
import { TicketController } from './ticket.controller';
import { Ticket } from '../entities/ticket.entity';
import { CategoryModule } from '../category/category.module';
import { SlaModule } from '../sla/sla.module';
import { TicketComment } from '../entities/ticket-comment.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Ticket, TicketComment]),
    CategoryModule,
    SlaModule,
  ],
  controllers: [TicketController],
  providers: [TicketService],
})
export class TicketModule {}
