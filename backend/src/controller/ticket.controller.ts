import { Request, Response } from 'express';
import { ticketService } from '../service/ticket.service.js';

export const ticketController = {
  async create(req: Request, res: Response) {
    try {
      const ticket = await ticketService.create(req.body);
      res.status(201).json(ticket);
    } catch (error) {
      res.status(500).json({ message: 'Failed to create ticket' });
    }
  },

  async list(req: Request, res: Response) {
    const tickets = await ticketService.list(req.query);
    res.json(tickets); // Now 'tickets' will be the actual array, not a Promise
  },

  async get(req: Request, res: Response) {
    try {
      const ticket = await ticketService.getById(req.params.id);
      res.json(ticket);
    } catch {
      res.status(404).json({ message: 'Ticket not found' });
    }
  },

  async update(req: Request, res: Response) {
    try {
      await ticketService.update(req.params.id, req.body);
      res.status(204).send();
    } catch {
      res.status(404).json({ message: 'Ticket not found' });
    }
  }
};