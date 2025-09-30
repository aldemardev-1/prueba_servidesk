import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, FindManyOptions, QueryRunner } from 'typeorm';
import {
  Ticket,
  TicketStatus,
  TicketPriority,
} from '../entities/ticket.entity';
import { TicketComment } from '../entities/ticket-comment.entity';
import { CategoryField, FieldType } from '../entities/category-field.entity';
import { CreateTicketDto } from './dto/create-ticket.dto';
import { UpdateTicketDto } from './dto/update-ticket.dto';
import { CreateCommentDto } from './dto/create-comment.dto';
import { TicketQueryDto } from './dto/ticket-query.dto';

import { CategoryService } from '../category/category.service';
import { SlaService } from '../sla/sla.service';

export interface TicketListResult {
  tickets: Ticket[];
  total: number;
}

@Injectable()
export class TicketService {
  constructor(
    @InjectRepository(Ticket)
    private ticketRepository: Repository<Ticket>,
    @InjectRepository(TicketComment)
    private commentRepository: Repository<TicketComment>,
    private categoryService: CategoryService,
    private slaService: SlaService,
  ) {}

  async create(dto: CreateTicketDto, requesterId: string): Promise<Ticket> {
    const category = await this.categoryService.findOne(dto.categoryId);
    if (!category || !category.slaPolicy) {
      throw new BadRequestException(
        'Categoría no válida o sin política de SLA.',
      );
    }

    const finalDynamicData: Record<string, any> = {};
    const fields: CategoryField[] = category.fields || [];
    for (const field of fields) {
      const value: unknown = dto.dynamicFieldsData?.[field.name];

      if (
        field.isRequired &&
        (value === undefined ||
          value === null ||
          (typeof value === 'string' && value.trim() === ''))
      ) {
        throw new BadRequestException(
          `El campo '${field.label}' es obligatorio.`,
        );
      }

      if (value !== undefined && value !== null && value !== '') {
        switch (field.type) {
          case FieldType.NUMBER: {
            const numValue = Number(value);
            if (isNaN(numValue)) {
              throw new BadRequestException(
                `El campo '${field.label}' debe ser un número válido.`,
              );
            }
            finalDynamicData[field.name] = numValue;
            break;
          }
          case FieldType.TEXT:
          case FieldType.TEXTAREA:
          case FieldType.SELECT:
          case FieldType.DATE:
          default:
            finalDynamicData[field.name] = String(value as string);
            break;
        }
      }
    }

    const { firstResponseTargetAt, resolutionTargetAt } =
      this.slaService.calculateSlaTargets(category.slaPolicy);
    const newTicket = this.ticketRepository.create({
      title: dto.title,
      requesterId: requesterId,
      category: category,
      categoryId: category.id,
      dynamicFieldsData: finalDynamicData,
      currentStatus: TicketStatus.NEW,
      priority: TicketPriority.MEDIUM,
      firstResponseTargetAt: firstResponseTargetAt,
      resolutionTargetAt: resolutionTargetAt,
    });

    return this.ticketRepository.save(newTicket);
  }

  async findAll(query: TicketQueryDto): Promise<TicketListResult> {
    const whereConditions = {
      ...(query.status && { currentStatus: query.status }),
      ...(query.priority && { priority: query.priority }),
      ...(query.assignedToId && { assignedToId: query.assignedToId }),
      ...(query.requesterId && { requesterId: query.requesterId }),
    };

    const hasFilters = Object.keys(whereConditions).length > 0;

    const findOptions: FindManyOptions<Ticket> = {
      ...(hasFilters && { where: whereConditions }),
      relations: ['category', 'requester', 'assignedTo'],
      order: { createdAt: 'DESC' },
    };

    const [tickets, total] =
      await this.ticketRepository.findAndCount(findOptions);
    console.log('tickets Backend: ', tickets);
    return { tickets, total };
  }

  async findOne(id: string): Promise<Ticket> {
    const ticket = await this.ticketRepository.findOne({
      where: { id },
      relations: ['category', 'requester', 'assignedTo'],
    });

    if (!ticket) {
      throw new NotFoundException(`Ticket con ID ${id} no encontrado.`);
    }
    return ticket;
  }

  async update(
    id: string,
    updateTicketDto: UpdateTicketDto,
  ): Promise<Ticket | null> {
    const { version, ...updateFields } = updateTicketDto;
    const queryRunner: QueryRunner =
      this.ticketRepository.manager.connection.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const ticket = await queryRunner.manager.findOne(Ticket, {
        where: { id },
      });

      if (!ticket) {
        throw new NotFoundException(`Ticket con ID ${id} no encontrado.`);
      }

      if (ticket.version !== version) {
        throw new BadRequestException(
          'Conflicto de Versión: El ticket ha sido modificado por otro usuario.',
        );
      }

      Object.assign(ticket, updateFields);
      ticket.version += 1;

      const updatedTicket = await queryRunner.manager.save(Ticket, ticket);
      await queryRunner.commitTransaction();
      return this.ticketRepository.findOne({
        where: { id: updatedTicket.id },
        relations: ['category', 'requester', 'assignedTo'],
      });
    } catch (err) {
      await queryRunner.rollbackTransaction();
      throw err;
    } finally {
      await queryRunner.release();
    }
  }

  async findCommentsByTicket(ticketId: string): Promise<TicketComment[]> {
    return this.commentRepository.find({
      where: { ticketId },
      relations: ['author'],
      order: { createdAt: 'ASC' },
    });
  }

  async createComment(dto: CreateCommentDto): Promise<TicketComment | null> {
    const newComment = this.commentRepository.create(dto);
    const savedComment = await this.commentRepository.save(newComment);
    return this.commentRepository.findOne({
      where: { id: savedComment.id },
      relations: ['author'],
    });
  }
}
