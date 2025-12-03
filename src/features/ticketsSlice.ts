import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

export interface Comment {
  id: string;
  text: string;
  timestamp: string;
}

export interface Ticket {
  id: string;
  title: string;
  description: string;
  status: 'open' | 'in progress' | 'closed';
  comments: Comment[];
}

interface TicketsState {
  tickets: Ticket[];
}

const initialState: TicketsState = {
  tickets: [],
};

const ticketsSlice = createSlice({
  name: 'tickets',
  initialState,
  reducers: {
    addTicket: (state, action: PayloadAction<Omit<Ticket, 'id' | 'comments' | 'status'>>) => {
      const newTicket: Ticket = {
        id: Date.now().toString(),
        title: action.payload.title,
        description: action.payload.description,
        status: 'open',
        comments: [],
      };
      state.tickets.push(newTicket);
    },
    updateTicketStatus: (state, action: PayloadAction<{ ticketId: string; status: Ticket['status'] }>) => {
      const ticket = state.tickets.find(t => t.id === action.payload.ticketId);
      if (ticket) {
        ticket.status = action.payload.status;
      }
    },
    addComment: (state, action: PayloadAction<{ ticketId: string; comment: Omit<Comment, 'id' | 'timestamp'> }>) => {
      const ticket = state.tickets.find(t => t.id === action.payload.ticketId);
      if (ticket) {
        const newComment: Comment = {
          id: Date.now().toString(),
          text: action.payload.comment.text,
          timestamp: new Date().toISOString(),
        };
        ticket.comments.push(newComment);
      }
    },
  },
});

export const { addTicket, addComment, updateTicketStatus } = ticketsSlice.actions;
export default ticketsSlice.reducer;