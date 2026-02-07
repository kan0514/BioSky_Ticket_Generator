import { ticketRepo } from '../repositories/ticket.repo.js';
import { uuid } from '../utils/uuid.js';
import { Ticket } from '../types/ticket.js';

export const ticketService = {
  // Added async
  async create(data: Omit<Ticket, 'id' | 'status' | 'createdAt' | 'updatedAt'>) {
    const now = new Date().toISOString();

    const ticket: Ticket = {
      id: uuid(),
      status: 'OPEN',
      createdAt: now,
      updatedAt: now,
      ...data
    };

    await ticketRepo.create(ticket); // Must await
    return ticket;
  },

  async list(filters: any) {
    return await ticketRepo.findAll(filters); // Must await
  },

  async getById(id: string) {
    const ticket = await ticketRepo.findById(id); // Must await
    if (!ticket) throw new Error('NOT_FOUND');
    return ticket;
  },

  async update(id: string, data: Partial<Ticket>) {
    await this.getById(id); // Ensure it exists
    await ticketRepo.update(id, { ...data, updatedAt: new Date().toISOString() });
  }
};