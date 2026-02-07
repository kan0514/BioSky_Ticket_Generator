import { db } from '../config/db.js';
export const ticketRepo = {
    async create(ticket) {
        await db.run(`
      INSERT INTO tickets (
        id,
        title,
        description,
        status,
        priority,
        createdAt,
        updatedAt
      ) VALUES (?, ?, ?, ?, ?, ?, ?)
      `, [
            ticket.id,
            ticket.title,
            ticket.description,
            ticket.status,
            ticket.priority,
            ticket.createdAt,
            ticket.updatedAt
        ]);
    },
    async findAll(filters) {
        let query = `SELECT * FROM tickets WHERE 1=1`;
        const params = [];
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
        query += ` ORDER BY createdAt ${filters.sort === 'oldest' ? 'ASC' : 'DESC'}`;
        return (await db.all(query, params));
    },
    async findById(id) {
        return (await db.get(`SELECT * FROM tickets WHERE id = ?`, [id]));
    },
    async update(id, data) {
        const updates = { ...data, updatedAt: new Date().toISOString() };
        const keys = Object.keys(updates);
        if (keys.length === 0)
            return;
        const setClause = keys.map(k => `${k} = ?`).join(', ');
        const values = keys.map(k => updates[k]);
        await db.run(`
      UPDATE tickets
      SET ${setClause}
      WHERE id = ?
      `, [...values, id]);
    }
};
