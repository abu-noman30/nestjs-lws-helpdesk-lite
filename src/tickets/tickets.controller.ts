import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ChangeTicketStatusDto } from './dto/change-ticket-status.dto.js';
import { CreateTicketDto } from './dto/create-ticket.dto.js';
import { FilterTicketsQueryDto } from './dto/filter-tickets-query.dto.js';
import { UpdateTicketDto } from './dto/update-ticket.dto.js';
import { StaffGuard } from './guard/staff.guard.js';
import { PositiveIdPipe } from './pipes/positive-id.pipe.js';
import { TicketsService } from './tickets.service.js';

@Controller('tickets')
export class TicketsController {
  constructor(private readonly ticketsService: TicketsService) {}
  @Get()
  getTickets(@Query() filterTicketsQueryDto: FilterTicketsQueryDto) {
    return this.ticketsService.getTickets(filterTicketsQueryDto);
  }

  @Get(':id')
  getTicketById(@Param('id', ParseIntPipe, PositiveIdPipe) id: number) {
    return this.ticketsService.getTicketById(id);
  }

  @Post()
  createTicket(@Body() createTicketDto: CreateTicketDto) {
    return this.ticketsService.createTicket(createTicketDto);
  }

  @Patch(':id')
  updateTicket(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateTicketDto: UpdateTicketDto,
  ) {
    return this.ticketsService.updateTicket(id, updateTicketDto);
  }

  @UseGuards(StaffGuard)
  @Patch(':id/status')
  changeTicketStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body() changeTicketStatusDto: ChangeTicketStatusDto,
  ) {
    return this.ticketsService.changeTicketStatus(id, changeTicketStatusDto);
  }
}
