import { Router } from 'express';
import { ticketController } from '../controller/ticket.controller.js';
import { validate } from '../middlewares/validate.js';
import {
  createTicketSchema,
  updateTicketSchema
} from '../validations/ticket.validation.js';
import { ticketRepo } from '../repositories/ticket.repo.js';
import { db } from '../config/db.js';

const router = Router();

router.get('/', ticketController.list);
router.post('/', validate(createTicketSchema), ticketController.create);
router.get('/:id', ticketController.get);
router.patch('/:id', validate(updateTicketSchema), ticketController.update);
router.post('/:id/comments', async (req, res) => {
  try {
    const { authorName, message } = req.body;
    const ticketId = req.params.id;

    // Validation: Check if data exists before hitting the DB
    if (!authorName || !message) {
      return res.status(400).json({ message: "authorName and message are required" });
    }

    const comment = { 
      id: crypto.randomUUID(), 
      authorName, 
      message,
      createdAt: new Date().toISOString()
    };

    await ticketRepo.addComment(ticketId, comment);
    res.status(201).json(comment);
  } catch (error) {
    console.error("DB Error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});
router.get('/:id/comments', async (req, res) => {
  try {
    const ticketId = req.params.id;
    // Query the database for comments matching this ticketId
    const comments = await db.all(
      `SELECT * FROM comments WHERE ticketId = ? ORDER BY createdAt DESC`,
      [ticketId]
    );
    res.json(comments);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch comments" });
  }
});

export default router;
