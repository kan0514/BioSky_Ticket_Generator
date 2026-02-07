import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { ticketApi } from '../api/tickets.api';

export default function CommentSection({ ticketId }: { ticketId: string }) {
  const [author, setAuthor] = useState('');
  const [msg, setMsg] = useState('');
  const queryClient = useQueryClient();

 const { data: comments, isLoading, isError } = useQuery({
  queryKey: ['comments', ticketId],
  queryFn: () => ticketApi.getComments(ticketId).then(res => res.data),
  // Add this to help debugging
  retry: false 
});

if (isLoading) return <p>Loading comments...</p>;
if (isError) return <p className="text-danger">Could not load comments.</p>;

  const mutation = useMutation({
  mutationFn: (newComment: { authorName: string; message: string }) => 
    ticketApi.addComment(ticketId, newComment),
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['comments', ticketId] });
    setMsg(''); 
  }
});

  return (
    <div className="mt-4">
      <h5>Comments ({comments?.length || 0})</h5>
      
      {/* Add Comment Form */}
      <div className="card p-3 mb-3 bg-light">
        <input className="form-control mb-2" placeholder="Your Name" value={author} onChange={e => setAuthor(e.target.value)} />
        <textarea className="form-control mb-2" placeholder="Add a comment..." value={msg} onChange={e => setMsg(e.target.value)} />
        <button 
          className="btn btn-sm btn-primary" 
          onClick={() => mutation.mutate({ authorName: author || "Anonymous", message: msg })}
          disabled={!msg || mutation.isPending}
        > Post Comment </button>
      </div>

      {comments?.length === 0 ? (
      <p className="text-muted">No comments yet. Be the first to start the conversation!</p>
    ) : (
      comments.map(c => (
        <div key={c.id} className="card mb-2 p-2 bg-light border-0">
          <div className="d-flex justify-content-between">
            <strong>{c.authorName}</strong>
            <small className="text-muted">{new Date(c.createdAt).toLocaleString()}</small>
          </div>
          <p className="mb-0">{c.message}</p>
        </div>
      ))
    )}
  </div>
  )
}