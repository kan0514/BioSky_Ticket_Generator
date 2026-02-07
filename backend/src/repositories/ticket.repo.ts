import { db } from '../config/db.js';
import { Ticket } from '../types/ticket.js';

export const ticketRepo = {
  async create(ticket: Ticket): Promise<void> {
    await db.run(
      `
      INSERT INTO tickets (
        id,
        title,
        description,
        status,
        priority,
        createdAt,
        updatedAt
      ) VALUES (?, ?, ?, ?, ?, ?, ?)
      `,
      [
        ticket.id,
        ticket.title,
        ticket.description,
        ticket.status,
        ticket.priority,
        ticket.createdAt,
        ticket.updatedAt
      ]
    );
  },

  async findAll(filters: any): Promise<Ticket[]> {
    let query = `SELECT * FROM tickets WHERE 1=1`;
    const params: any[] = [];

    if (filters.q) {
      query += ` AND (title LIKE ? OR description LIKE ?)`;
      params.push(`%${filters.q}%`, `%${filters.q}%`);
    }

    if (filters.status) {
      query += ` AND status = ?`;
      params.push(filters.status);
    }

    if (filters.priority) {
      query += ` AND priority = ?`;
      params.push(filters.priority);
    }

    query += ` ORDER BY createdAt ${
      filters.sort === 'oldest' ? 'ASC' : 'DESC'
    }`;

    return (await db.all(query, params)) as Ticket[];
  },

  async findById(id: string): Promise<Ticket | undefined> {
    return (await db.get(
      `SELECT * FROM tickets WHERE id = ?`,
      [id]
    )) as Ticket | undefined;
  },

  async update(id: string, data: Partial<Ticket>): Promise<void> {
    const updates = { ...data, updatedAt: new Date().toISOString() };
    const keys = Object.keys(updates);

    if (keys.length === 0) return;

    const setClause = keys.map(k => `${k} = ?`).join(', ');
    const values = keys.map(k => (updates as any)[k]);

    await db.run(
      `
      UPDATE tickets
      SET ${setClause}
      WHERE id = ?
      `,
      [...values, id]
    );
  },

  async addComment(ticketId: any, comment: { id: any; authorName: any; message: any; }) {
  await db.run(
    `INSERT INTO comments (id, ticketId, authorName, message, createdAt) VALUES (?, ?, ?, ?, ?)`,
    [comment.id, ticketId, comment.authorName, comment.message, new Date().toISOString()]
  );
}
};
