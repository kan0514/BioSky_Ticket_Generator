import { ticketRepo } from '../repositories/ticket.repo.js';
import { uuid } from '../utils/uuid.js';
export const ticketService = {
    // Added async
    async create(data) {
        const now = new Date().toISOString();
        const ticket = {
            id: uuid(),
            status: 'OPEN',
            createdAt: now,
            updatedAt: now,
            ...data
        };
        await ticketRepo.create(ticket); // Must await
        return ticket;
    },
    async list(filters) {
        return await ticketRepo.findAll(filters); // Must await
    },
    async getById(id) {
        const ticket = await ticketRepo.findById(id); // Must await
        if (!ticket)
            throw new Error('NOT_FOUND');
        return ticket;
    },
    async update(id, data) {
        await this.getById(id); // Ensure it exists
        await ticketRepo.update(id, { ...data, updatedAt: new Date().toISOString() });
    }
};
