import { PartialType } from '@nestjs/mapped-types';
import { CreateTicketDto } from './create-ticket.dto';
import { TicketStatus, TicketPriority } from '../../entities/ticket.entity';

export class UpdateTicketDto extends PartialType(CreateTicketDto) {
  currentStatus?: TicketStatus;
  priority?: TicketPriority;
  assignedToId?: string | null;
  version?: number;
  dynamicFieldsData?: Record<string, any>;
}
