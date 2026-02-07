import axios from 'axios';
import type { Ticket,Comment } from '../types/ticket';

const API = axios.create({ baseURL: 'http://localhost:3000' });

export const ticketApi = {
  // Support server-side filtering & sorting
  getTickets: (params: any) => API.get<Ticket[]>('/tickets', { params }),
  getTicket: (id: string) => API.get<Ticket>(`/tickets/${id}`),
  createTicket: (data: Partial<Ticket>) => API.post<Ticket>('/tickets', data),
  updateTicket: (id: string, data: Partial<Ticket>) => API.patch(`/tickets/${id}`, data),
  addComment: (ticketId: string, data: { authorName: string; message: string }) => 
    API.post(`/tickets/${ticketId}/comments`, data),
  getComments: (ticketId: string) => API.get<Comment[]>(`/tickets/${ticketId}/comments`),
};