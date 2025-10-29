import { ref } from 'vue';

const tickets = ref([]);

export function useTickets() {
  const createTicket = (title, description) => {
    tickets.value.push({ id: Date.now(), title, description, status: 'open' });
  };

  const closeTicket = (id) => {
    const ticket = tickets.value.find(t => t.id === id);
    if (ticket) ticket.status = 'closed';
  };

  return { tickets, createTicket, closeTicket };
}
