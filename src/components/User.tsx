import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import { addTicket, addComment } from '../features/ticketsSlice';
import type { RootState } from '../store';
import type { Ticket } from '../features/ticketsSlice';

interface TicketFormData {
  title: string;
  description: string;
}

interface CommentFormData {
  comment: string;
}

const User: React.FC = () => {
  const dispatch = useDispatch();
  const tickets = useSelector((state: RootState) => state.tickets.tickets);
  const [currentView, setCurrentView] = useState<'dashboard' | 'tickets' | 'status'>('dashboard');

  const ticketForm = useForm<TicketFormData>();
  const commentForms = useForm<CommentFormData>();

  const onSubmitTicket = (data: TicketFormData) => {
    dispatch(addTicket({ title: data.title, description: data.description }));
    ticketForm.reset();
  };

  const onSubmitComment = (ticketId: string, data: CommentFormData) => {
    dispatch(addComment({ ticketId, comment: { text: data.comment } }));
    commentForms.reset();
  };

  const handleLogout = () => {
    alert('Logged out successfully!');
    // In a real app, clear auth state and navigate to login
  };

  const TicketCard: React.FC<{ ticket: Ticket }> = ({ ticket }) => (
    <div className="bg-white p-4 rounded shadow mb-4">
      <h3 className="text-lg font-semibold">{ticket.title}</h3>
      <p className="text-gray-700 mb-2">{ticket.description}</p>
      <p className="text-sm text-blue-600 mb-4">Status: {ticket.status}</p>

      {/* Comments */}
      <div className="mb-4">
        <h4 className="font-medium mb-2">Comments</h4>
        {ticket.comments.length > 0 ? (
          <ul className="space-y-2">
            {ticket.comments.map((comment) => (
              <li key={comment.id} className="bg-gray-100 p-2 rounded">
                <p>{comment.text}</p>
                <small className="text-gray-500">{new Date(comment.timestamp).toLocaleString()}</small>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-500">No comments yet.</p>
        )}
      </div>

      {/* Add Comment Form */}
      <form
        onSubmit={commentForms.handleSubmit((data) => onSubmitComment(ticket.id, data))}
        className="space-y-2"
      >
        <div>
          <label className="block text-sm font-medium">Add Comment</label>
          <textarea
            {...commentForms.register('comment', { required: true })}
            className="mt-1 block w-full border border-gray-300 rounded px-3 py-2"
            placeholder="Your comment"
            rows={2}
          />
        </div>
        <button
          type="submit"
          className="bg-blue-400 text-white px-4 py-2 rounded hover:bg-blue-500"
        >
          Post Comment
        </button>
      </form>
    </div>
  );

  const DashboardContent = () => (
    <>
      <h1 className="text-2xl font-bold mb-4">User Dashboard</h1>

      {/* Create Ticket Form */}
      <div className="bg-white p-4 rounded shadow mb-6">
        <h2 className="text-xl font-semibold mb-2">Create a Ticket</h2>
        <form onSubmit={ticketForm.handleSubmit(onSubmitTicket)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium">Title</label>
            <input
              {...ticketForm.register('title', { required: true })}
              className="mt-1 block w-full border border-gray-300 rounded px-3 py-2"
              placeholder="Ticket title"
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Description</label>
            <textarea
              {...ticketForm.register('description', { required: true })}
              className="mt-1 block w-full border border-gray-300 rounded px-3 py-2"
              placeholder="Ticket description"
              rows={4}
            />
          </div>
          <button
            type="submit"
            className="bg-blue-400 text-white px-4 py-2 rounded hover:bg-gray-800"
          >
            Create Ticket
          </button>
        </form>
      </div>

      {/* Recent Tickets */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Recent Tickets</h2>
        {tickets.slice(-5).map((ticket) => (
          <TicketCard key={ticket.id} ticket={ticket} />
        ))}
      </div>
    </>
  );

  const TicketsContent = () => (
    <>
      <h1 className="text-2xl font-bold mb-4">Previous Tickets</h1>
      <div className="space-y-4">
        {tickets.map((ticket) => (
          <TicketCard key={ticket.id} ticket={ticket} />
        ))}
      </div>
    </>
  );

  const StatusContent = () => (
    <>
      <h1 className="text-2xl font-bold mb-4">Ticket Progress Status</h1>
      <div className="space-y-4">
        {tickets.map((ticket) => (
          <div key={ticket.id} className="bg-white p-4 rounded shadow">
            <h3 className="text-lg font-semibold">{ticket.title}</h3>
            <p className="text-gray-700">{ticket.description}</p>
            <p className={`text-sm font-medium mt-2 ${
              ticket.status === 'open' ? 'text-red-600' :
              ticket.status === 'in progress' ? 'text-yellow-600' :
              'text-green-600'
            }`}>
              Status: {ticket.status}
            </p>
          </div>
        ))}
      </div>
    </>
  );

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Side Menu */}
      <aside className="w-64 bg-blue-400 text-white p-4">
        <h2 className="text-xl font-bold mb-6">Menu</h2>
        <nav>
          <ul className="space-y-4">
            <li>
              <button
                onClick={() => setCurrentView('dashboard')}
                className={`block w-full text-left px-4 py-2 rounded ${
                  currentView === 'dashboard' ? 'bg-blue-400' : 'hover:bg-gray-800'
                }`}
              >
                Dashboard
              </button>
            </li>
            <li>
              <button
                onClick={() => setCurrentView('tickets')}
                className={`block w-full text-left px-4 py-2 rounded ${
                  currentView === 'tickets' ? 'bg-blue-400' : 'hover:bg-gray-800'
                }`}
              >
                Previous Tickets
              </button>
            </li>
            <li>
              <button
                onClick={() => setCurrentView('status')}
                className={`block w-full text-left px-4 py-2 rounded ${
                  currentView === 'status' ? 'bg-blue-400' : 'hover:bg-gray-800'
                }`}
              >
                Progress Status
              </button>
            </li>
            <li>
              <button
                onClick={handleLogout}
                className="block w-full text-left px-4 py-2 rounded hover:bg-red-700"
              >
                Logout
              </button>
            </li>
          </ul>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 overflow-y-auto">
        {currentView === 'dashboard' && <DashboardContent />}
        {currentView === 'tickets' && <TicketsContent />}
        {currentView === 'status' && <StatusContent />}
      </main>
    </div>
  );
};

export default User;