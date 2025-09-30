import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Patch,
  UseGuards,
  Query,
} from '@nestjs/common';
import { TicketListResult, TicketService } from './ticket.service';
import { CreateTicketDto } from './dto/create-ticket.dto';
import { UpdateTicketDto } from './dto/update-ticket.dto';
import { CreateCommentDto } from './dto/create-comment.dto';
import { Ticket } from '../entities/ticket.entity';
import { TicketComment } from '../entities/ticket-comment.entity';

import { AgentAuthGuard } from '../auth/agent-auth.guard';
import { User, Agent } from '../auth/user.decorator';
import { TicketQueryDto } from './dto/ticket-query.dto';

@Controller('tickets')
export class TicketController {
  constructor(private readonly ticketService: TicketService) {}

  @Post()
  create(@Body() createTicketDto: CreateTicketDto): Promise<Ticket> {
    const MOCK_REQUESTER_ID = '00000000-0000-0000-0000-000000000001';
    return this.ticketService.create(createTicketDto, MOCK_REQUESTER_ID);
  }

  @Get()
  findAll(@Query() ticketQueryDto: TicketQueryDto): Promise<TicketListResult> {
    return this.ticketService.findAll(ticketQueryDto);
  }

  @Get(':id')
  findOne(@Param('id') id: Ticket['id']): Promise<Ticket> {
    return this.ticketService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(AgentAuthGuard)
  async update(
    @Param('id') id: Ticket['id'],
    @Body() updateTicketDto: UpdateTicketDto,
    // @User() agent: Agent,
  ): Promise<Ticket | null> {
    return this.ticketService.update(id, updateTicketDto);
  }

  @Get(':id/comments')
  async findComments(@Param('id') id: Ticket['id']): Promise<TicketComment[]> {
    return this.ticketService.findCommentsByTicket(id);
  }

  @Post('comments')
  @UseGuards(AgentAuthGuard)
  async createComment(
    @Body() createCommentDto: Omit<CreateCommentDto, 'authorId'>,
    @User() agent: Agent,
  ): Promise<TicketComment | null> {
    const finalCommentDto: CreateCommentDto = {
      ...createCommentDto,
      authorId: agent.id,
    };

    return this.ticketService.createComment(finalCommentDto);
  }
}
