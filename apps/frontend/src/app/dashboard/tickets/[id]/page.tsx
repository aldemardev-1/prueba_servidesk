'use client'; 

import React from 'react';
import { useTicketDetail } from '@/hooks/useTicketDetail';
import { TicketDetailView } from '@/components/TicketDetailView';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { ChevronLeft, AlertTriangle } from 'lucide-react';
import Link from 'next/link';

const MOCK_AGENT_LIST = [
    { id: '00000000-0000-0000-0000-000000000002', name: 'Agente Smith (ID: 2)' },
    { id: '00000000-0000-0000-0000-000000000003', name: 'Agente Johnson (ID: 3)' },
    { id: '00000000-0000-0000-0000-000000000004', name: 'Agente Pérez (ID: 4)' },
];

export default function TicketDetailPage({ params }: { params: { id: string } }) {
  const { id } = params;

  const { 
      ticket, 
      isLoading, 
      isUpdating, 
      error, 
      updateTicket, 
      fetchTicket
  } = useTicketDetail(id);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 p-10">
        <div className="text-center p-20 border rounded-lg bg-white shadow">
          Cargando detalles del Ticket #{id.substring(0, 8)}...
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto p-6 md:p-10">
        
        <Link 
          href="/dashboard" 
          className="inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-800 mb-6"
        >
          <ChevronLeft className="w-4 h-4 mr-1" />
          Volver al Dashboard
        </Link>

        {error && (
          <Alert variant="destructive" className="mb-6">
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle>Error de Operación</AlertTitle>
            <AlertDescription>
                {error} 
                {error.includes('Conflicto de Versión') && (
                    <button 
                        onClick={fetchTicket} 
                        className="ml-4 font-semibold underline text-sm hover:text-red-700"
                        disabled={isUpdating}
                    >
                        Recargar Ticket y Actualizar Vista
                    </button>
                )}
            </AlertDescription>
          </Alert>
        )}
    
        {ticket && (
            <TicketDetailView 
                ticket={ticket} 
                updateTicket={updateTicket} 
                isUpdating={isUpdating}
                agentList={MOCK_AGENT_LIST}
            />
        )}
      </div>
    </main>
  );
}