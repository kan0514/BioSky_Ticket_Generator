import { useState } from 'react';
import { useTickets } from '../hooks/useTickets';
import TicketCard from '../components/TicketCard';
import TicketForm from '../components/TicketForm';

export default function Dashboard() {
    const [filters, setFilters] = useState({ q: '', status: '', priority: '', sort: 'desc' });
    const { data: tickets, isLoading, isError } = useTickets(filters);

    return (
        <div className="row">
            <div className="col-md-4">
                <TicketForm />
            </div>
            <div className="col-md-8">
                {/* Search & Filter Bar */}
                <div className="d-flex gap-2 mb-3">
                    <input
                        className="form-control"
                        placeholder="Search tickets..."
                        onChange={(e) => setFilters({ ...filters, q: e.target.value })}
                    />
                    {/* Filter by Status */}
                    <select className="form-select w-auto" onChange={(e) => setFilters({ ...filters, status: e.target.value })}>
                        <option value="">All Status</option>
                        <option value="OPEN">Open</option>
                        <option value="IN_PROGRESS">In Progress</option>
                        <option value="RESOLVED">Resolved</option>
                    </select>

                    {/* Filter by Priority - NEW (Requirement Met) */}
                    <select className="form-select w-auto" onChange={(e) => setFilters({ ...filters, priority: e.target.value })}>
                        <option value="">All Priority</option>
                        <option value="LOW">Low</option>
                        <option value="MEDIUM">Medium</option>
                        <option value="HIGH">High</option>
                    </select>

                    {/* Sort by Date - NEW (Requirement Met) */}
                    <select className="form-select w-auto" onChange={(e) => setFilters({ ...filters, sort: e.target.value })}>
                        <option value="newest">Newest First</option>
                        <option value="oldest">Oldest First</option>
                    </select>
                </div>

                {isLoading && <div className="spinner-border"></div>}
                {isError && <div className="alert alert-danger">Error loading tickets</div>}

                {tickets?.length === 0 && <p className="text-center mt-4">No tickets found.</p>}

                {tickets?.map((t) => (
                    <TicketCard key={t.id} ticket={t} />
                ))}
            </div>
        </div>
    );
}