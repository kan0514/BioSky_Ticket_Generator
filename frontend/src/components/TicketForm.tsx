import { useState } from 'react';
import { ticketApi } from '../api/tickets.api';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export default function TicketForm() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('LOW');
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (newTicket: any) => ticketApi.createTicket(newTicket),
    onSuccess: () => {
      // THIS replaces onCreated(). It tells the Dashboard to refetch.
      queryClient.invalidateQueries({ queryKey: ['tickets'] });
      setTitle('');
      setDescription('');
    }
  });

  const submit = async (e: any) => {
    e.preventDefault();
   mutation.mutate({ title, description, priority });
  };

  return (
    <form className="card p-3 mb-4 shadow-sm" onSubmit={submit}>
      <h5>Create Ticket</h5>
      <input className="form-control mb-2" placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} required />
      <textarea className="form-control mb-2" placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} />
      <select className="form-select mb-3" value={priority} onChange={e => setPriority(e.target.value)}>
        <option value="LOW">LOW</option>
        <option value="MEDIUM">MEDIUM</option>
        <option value="HIGH">HIGH</option>
      </select>
      <button className="btn btn-primary" disabled={mutation.isPending}>
        {mutation.isPending ? 'Saving...' : 'Create'}
      </button>
    </form>
  );
}
