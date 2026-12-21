import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ChangeTicketStatusDto } from './dto/change-ticket-status.dto.js';
import { CreateTicketDto } from './dto/create-ticket.dto.js';
import { FilterTicketsQueryDto } from './dto/filter-tickets-query.dto.js';
import { UpdateTicketDto } from './dto/update-ticket.dto.js';
import { TicketEntity } from './entities/ticket.entity.js';
import { Ticket } from './ticket.interface.js';

@Injectable()
export class TicketsService {
  private readonly tickets: Ticket[] = [
    {
      id: 1,
      title: 'Ticket 1',
      description: 'Description for Ticket 1',
      priority: 'high',
      status: 'open',
      createdAt: '2023-01-01T00:00:00Z',
    },
    {
      id: 2,
      title: 'Ticket 2',
      description: 'Description for Ticket 2',
      priority: 'medium',
      status: 'closed',
      createdAt: '2023-01-02T00:00:00Z',
    },
    {
      id: 3,
      title: 'Ticket 3',
      description: 'Description for Ticket 3',
      priority: 'low',
      status: 'open',
      createdAt: '2023-01-03T00:00:00Z',
    },
  ];
  private nextTicketId = 4;

  constructor(
    @InjectRepository(TicketEntity)
    private ticketRepository: typeof TicketEntity,
  ) {}

  async getTickets(filterTicketsQueryDto: FilterTicketsQueryDto): Promise<Ticket[]> {
    let tickets = this.tickets;

    if (filterTicketsQueryDto?.status) {
      tickets = tickets.filter(
        (ticket) => ticket.status === filterTicketsQueryDto.status,
      );
    }
    if (filterTicketsQueryDto?.priority) {
      tickets = tickets.filter(
        (ticket) => ticket.priority === filterTicketsQueryDto.priority,
      );
    }

    return tickets;
  }

  getTicketById(id: number) {
    const ticket = this.tickets.find((ticket) => ticket.id === id);
    if (!ticket) {
      throw new NotFoundException(`Ticket with id ${id} not found`);
    }
    return ticket;
  }

  createTicket(createTicketDto: CreateTicketDto) {
    const newTicket: Ticket = {
      id: this.nextTicketId++,
      title: createTicketDto.title,
      description: createTicketDto.description,
      priority: createTicketDto.priority,
      status: 'open',
      createdAt: new Date().toISOString(),
    };

    this.tickets.push(newTicket);
    return newTicket;
  }

  updateTicket(id: number, updateTicketDto: UpdateTicketDto) {
    const ticket = this.getTicketById(id);
    if (ticket.status === 'closed') {
      throw new BadRequestException(
        `Ticket with id ${id} is closed and cannot be updated`,
      );
    }

    Object.assign(ticket, updateTicketDto);
    return ticket;
  }

  changeTicketStatus(id: number, changeTicketStatusDto: ChangeTicketStatusDto) {
    const ticket = this.getTicketById(id);
    if (!ticket) {
      throw new NotFoundException(`Ticket with id ${id} not found`);
    }

    ticket.status = changeTicketStatusDto.status;
    return ticket;
  }
}
