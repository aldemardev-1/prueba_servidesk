'use client';
import { useAgentTickets } from '@/hooks/useAgentTickets';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DataTable } from '@/components/ui/data-table'; 
import { AgentTicketColumns } from '@/components/tickets/AgentTicketColumns'; 
import { Loader } from 'lucide-react';

export default function AgentDashboardPage() {
  
  const { tickets, total, isLoading, error } = useAgentTickets({
    page: 1, 
    limit: 10,
  });

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <Loader className="animate-spin" size={32} />
        <span className="ml-2 text-gray-600">Cargando tus tickets asignados...</span>
      </div>
    );
  }

  if (error) {
    return <div className="text-red-500 p-4">Error: {error}</div>;
  }

  return (
    <div className="p-8">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-bold">Mis Tickets Asignados ({total})</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable
            columns={AgentTicketColumns} 
            data={tickets} 
            // totalRows={total}
            // onPageChange={...}
          />
        </CardContent>
      </Card>
    </div>
  );
}

