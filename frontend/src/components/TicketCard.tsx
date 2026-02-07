import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ticketApi } from '../api/tickets.api';
import type { Ticket } from '../types/ticket';
import { Link } from 'react-router-dom';

interface Props {
  ticket: Ticket;
}

export default function TicketCard({ ticket }: Props) {
  const queryClient = useQueryClient();

  // React Query Mutation replaces the manual 'refresh' prop logic
  const updateMutation = useMutation({
    mutationFn: (newStatus: string) => ticketApi.updateTicket(ticket.id, { status: newStatus as any }),
    onSuccess: () => {
      // Automatically triggers Dashboard to refetch
      queryClient.invalidateQueries({ queryKey: ['tickets'] });
    },
    onError: () => {
      alert("Status update failed. Please use valid status options.");
    }
  });

  // Helper for Badge Color - Essential for UX!
  const getBadgeColor = (priority: string) => {
    switch (priority) {
      case 'HIGH': return 'danger';
      case 'MEDIUM': return 'warning';
      case 'LOW': return 'secondary';
      default: return 'info';
    }
  };

  return (
    <div className="card shadow-sm mb-3 border-start border-4"
      style={{ borderLeftColor: `var(--bs-${getBadgeColor(ticket.priority)}) !important` }}>
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-start">
          <h5>{ticket.title}</h5>
          <span className={`badge bg-${getBadgeColor(ticket.priority)}`}>
            {ticket.priority}
          </span>
        </div>

        <p className="text-muted">{ticket.description}</p>

        <div className="mt-3 d-flex align-items-center gap-3">
          <div className="flex-grow-1">
            <label className="form-label small fw-bold mb-1">Status</label>
            <select
              className="form-select form-select-sm"
              value={ticket.status}
              onChange={(e) => updateMutation.mutate(e.target.value)}
              disabled={updateMutation.isPending}
            >
              <option value="OPEN">OPEN</option>
              <option value="IN_PROGRESS">IN PROGRESS</option>
              <option value="RESOLVED">RESOLVED</option>
              {/* CLOSED is removed because Backend Joi validation rejects it */}
            </select>
            <p className="text-muted small mb-0">
              Created on: {new Date(ticket.createdAt).toLocaleDateString()}
            </p>
          </div>

          {updateMutation.isPending && (
            <div className="spinner-border spinner-border-sm text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          )}
        </div>
      </div>
    <h5>
  <Link to={`/ticket/${ticket.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
    {ticket.title}
  </Link>
</h5>
    </div>
  );
}