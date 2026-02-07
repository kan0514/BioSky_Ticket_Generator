import express from 'express';
import ticketRoutes from './routes/ticket.routes.js';
import { errorHandler } from './middlewares/errorHandler.js';
import cors from 'cors';

export const app = express();
app.use(cors());

app.use(express.json());

app.use('/tickets', ticketRoutes);

app.use(errorHandler);
