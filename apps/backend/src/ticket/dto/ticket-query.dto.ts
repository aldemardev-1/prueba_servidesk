import {
  IsOptional,
  IsEnum,
  IsUUID,
  IsBoolean,
  IsString,
} from 'class-validator';
import { Transform } from 'class-transformer';
import { TicketStatus, TicketPriority } from '../../entities/ticket.entity';

export class TicketQueryDto {
  @IsOptional()
  @IsEnum(TicketStatus, {
    message: 'El estado del ticket debe ser un valor válido.',
  })
  status?: TicketStatus;

  @IsOptional()
  @IsEnum(TicketPriority, {
    message: 'La prioridad del ticket debe ser un valor válido.',
  })
  priority?: TicketPriority;

  @IsOptional()
  @IsUUID(undefined, { message: 'El ID asignado debe ser un UUID válido.' })
  assignedToId?: string;

  @IsOptional()
  @IsUUID(undefined, {
    message: 'El ID del solicitante debe ser un UUID válido.',
  })
  requesterId?: string;

  @IsOptional()
  @Transform(({ value }) => value === 'true' || value === true || value === '1')
  @IsBoolean({
    message: 'isAssignedToMe debe ser un valor booleano (true/false).',
  })
  isAssignedToMe?: boolean;
  @IsOptional()
  @IsString({ message: 'El término de búsqueda debe ser una cadena de texto.' })
  q?: string;
}
