import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { ticketApi } from '../api/tickets.api';
import CommentSection from '../feature/CommentSection';

export default function TicketDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const { data: ticket, isLoading, error } = useQuery({
    queryKey: ['ticket', id],
    queryFn: () => ticketApi.getTicket(id!).then(res => res.data),
    enabled: !!id,
  });

  if (isLoading) return <div className="container mt-5">Loading ticket details...</div>;
  if (error || !ticket) return <div className="alert alert-danger">Ticket not found</div>;

  return (
    <div className="container mt-4">
      <button className="btn btn-outline-secondary mb-3" onClick={() => navigate(-1)}>
        ← Back to Dashboard
      </button>

      <div className="card shadow-sm">
        <div className="card-header d-flex justify-content-between align-items-center">
          <h2 className="mb-0">{ticket.title}</h2>
          <span className={`badge bg-${ticket.priority === 'HIGH' ? 'danger' : 'info'}`}>
            {ticket.priority}
          </span>
        </div>
        <div className="card-body">
          <p className="lead">{ticket.description}</p>
          <hr />
          <div className="text-muted small">
            Created: {new Date(ticket.createdAt).toLocaleString()} | 
            Status: <strong>{ticket.status}</strong>
          </div>
        </div>
      </div>
      <CommentSection ticketId={id!} />
    </div>
  );
}