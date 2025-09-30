import { ColumnDef } from '@tanstack/react-table';
import { Badge } from '@/components/ui/badge';
import { Ticket } from '@/hooks/useTickets'; 
export const AgentTicketColumns: ColumnDef<Ticket>[] = [
  {
    accessorKey: 'id',
    header: 'ID',
    cell: ({ row }) => <span className="font-semibold">{row.original.id}</span>,
  },
  {
    accessorKey: 'title',
    header: 'Título',
  },
  {
    accessorKey: 'currentStatus',
    header: 'Estado',
    cell: ({ row }) => {
      const status = row.original.currentStatus;
      let variant: 'default' | 'secondary' | 'destructive' | 'outline' = 'default';
      if (status === 'NEW' || status === 'URGENT') variant = 'destructive';
      if (status === 'PENDING') variant = 'secondary';
      if (status === 'RESOLVED' || status === 'CLOSED') variant = 'outline';
      
      return <Badge variant={variant}>{status}</Badge>;
    },
  },
  {
    accessorKey: 'priority',
    header: 'Prioridad',
    cell: ({ row }) => {
      const priority = row.original.priority;
      let className = 'font-medium';
      if (priority === 'URGENT') className += ' text-red-600';
      return <span className={className}>{priority}</span>;
    },
  },
  {
    accessorKey: 'createdAt',
    header: 'Creado',
    cell: ({ row }) => new Date(row.original.createdAt).toLocaleDateString(),
  },

];