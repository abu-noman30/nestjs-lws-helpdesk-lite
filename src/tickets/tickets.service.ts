import { Injectable, NotFoundException } from '@nestjs/common';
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

  getTickets() {
    return this.tickets;
  }

  getTicketById(id: number) {
    const ticket = this.tickets.find((ticket) => ticket.id === id);
    if (!ticket) {
      throw new NotFoundException(`Ticket with id ${id} not found`);
    }
    return ticket;
  }
}
