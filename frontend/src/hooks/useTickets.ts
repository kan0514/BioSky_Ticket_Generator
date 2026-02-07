import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { ticketApi } from '../api/tickets.api';

export const useTickets = (filters: any) => {
  return useQuery({
    queryKey: ['tickets', filters],
    queryFn: () => ticketApi.getTickets(filters).then(res => res.data),
  });
};

export const useUpdateTicket = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => ticketApi.updateTicket(id, data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['tickets'] }),
  });
};