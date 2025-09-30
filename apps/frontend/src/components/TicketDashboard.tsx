'use client';
import React from 'react';
import { useTickets, TicketListResult } from '@/hooks/useTickets';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleString('es-CO', { 
    day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
  });
};

const getStatusBadgeVariant = (status: TicketListResult['currentStatus'] ) => {
  switch (status) {
    case 'RESOLVED':
      return 'success';
    case 'PENDING':
      return 'warning';
    case 'IN_PROGRESS':
      return 'info';
    case 'CLOSED':
      return 'secondary';
    default:
      return 'default';
  }
};

export const TicketDashboard: React.FC = () => {
  const { tickets, isLoading, error } = useTickets();
  console.log('tickets: ', tickets);

  if (isLoading) return <div className="text-center p-8">Cargando dashboard de tickets...</div>;
  if (error) return <div className="text-center p-8 text-red-600 font-semibold">{error}</div>;

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-3xl font-extrabold text-gray-900 mb-6">Dashboard de Agente ({tickets?.length} Tickets)</h1>
      
      {tickets?.length === 0 ? (
          <div className="p-10 text-center border-2 border-dashed rounded-lg text-gray-500">
              No hay tickets en el sistema. ¡Crea uno desde la página principal!
          </div>
      ) : (
        <div className="border rounded-xl shadow-lg overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-gray-50">
                <TableHead>ID</TableHead>
                <TableHead>Título</TableHead>
                <TableHead>Categoría</TableHead>
                <TableHead>Solicitante</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead>Creado</TableHead>
                <TableHead className="text-right">SLA Respuesta</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tickets?.map((ticket) => (
                <TableRow key={ticket.id} className="hover:bg-gray-50 cursor-pointer">
                  <TableCell className="font-mono text-xs">{ticket.id.substring(0, 8)}</TableCell>
                  <TableCell className="font-medium max-w-xs truncate">{ticket.title}</TableCell>
                  <TableCell className="text-sm">{ticket.category.name}</TableCell>
                  <TableCell>
                    {ticket.requester.firstName} {ticket.requester.lastName}
                  </TableCell>
                  <TableCell>
                    <Badge variant={getStatusBadgeVariant(ticket?.currentStatus)}>
                        {ticket?.currentStatus.replace('_', ' ')}
                    </Badge>
                  </TableCell>
                  <TableCell>{formatDate(String(ticket.createdAt))}</TableCell>
                  <TableCell className="text-right font-semibold text-sm">
                    {/* Resaltar si la fecha está cerca (Lógica de F3) */}
                    {formatDate(String(ticket.firstResponseTargetAt))}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
};