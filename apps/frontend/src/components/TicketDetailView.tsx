import React from 'react';
import { TicketDetail, TicketUpdatePayload } from '@/hooks/useTicketDetail';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator'; 
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Clock, User, Tag, Calendar, MessageSquare, Loader2 } from 'lucide-react';

interface Agent {
    id: string; 
    name: string;
}

interface TicketDetailViewProps {
  ticket: TicketDetail;
  updateTicket: (payload: Partial<Omit<TicketUpdatePayload, 'version'>>) => Promise<boolean>;
  isUpdating: boolean;
  agentList: Agent[]; 
}
const formatDate = (dateString: string) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleString('es-CO', { 
        day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
    });
};

const getStatusBadgeVariant = (status: TicketDetail['currentStatus']) => {
    switch (status) {
        case 'RESOLVED': return 'success'; 
        case 'NEW': return 'info'; 
        case 'IN_PROGRESS': return 'default'; 
        case 'PENDING': return 'warning'; 
        default: return 'secondary';
    }
};

const getPriorityBadgeVariant = (priority: TicketDetail['priority']) => {
    switch (priority) {
        case 'URGENT': return 'destructive';
        case 'HIGH': return 'warning';
        case 'MEDIUM': return 'secondary';
        default: return 'outline';
    }
}

const STATUS_OPTIONS: TicketDetail['currentStatus'][] = ['NEW', 'IN_PROGRESS', 'PENDING', 'RESOLVED', 'CLOSED', 'CANCELLED'];
const PRIORITY_OPTIONS: TicketDetail['priority'][] = ['LOW', 'MEDIUM', 'HIGH', 'URGENT'];


export const TicketDetailView: React.FC<TicketDetailViewProps> = ({ 
    ticket, updateTicket, isUpdating, agentList 
}) => {
  
  const renderDynamicFields = () => {
    return Object.entries(ticket.dynamicFieldsData).map(([key, value]) => (
      <div key={key} className="space-y-1" >
        <Label className="font-semibold text-gray-700">
            {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
        </Label>
        <p className="text-gray-600 border p-2 rounded-md bg-gray-50 whitespace-pre-wrap text-sm">
            {typeof value === 'object' && value !== null ? JSON.stringify(value, null, 2) : String(value)}
        </p>
      </div>
    ));
  };
    
  return (
    <div className="p-6 md:p-10 max-w-6xl mx-auto">
      {/* ... (Hgroup y Título) ... */}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* COLUMNA PRINCIPAL (2/3) */}
        <div className="lg:col-span-2 space-y-8">
          
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center text-2xl font-bold text-gray-800">
                <MessageSquare className="w-5 h-5 mr-3 text-blue-600" />
                Detalles del Solicitante
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 font-semibold mb-4">
                Campos Específicos de la Categoría: <span className="text-blue-600">{ticket.category.name}</span>
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {renderDynamicFields()}
              </div>
            </CardContent>
          </Card>
          
          {/* ... (Placeholder Comentarios) ... */}
        </div>

        {/* BARRA LATERAL (1/3): GESTIÓN */}
        <div className="space-y-8">
            
            <Card className="shadow-lg sticky top-4">
                <CardHeader className="bg-gray-50 border-b">
                    <CardTitle className="text-xl flex items-center">
                        <Tag className="w-5 h-5 mr-2 text-gray-600" /> Gestión del Ticket
                        {isUpdating && <Loader2 className="w-4 h-4 ml-3 animate-spin text-blue-500" />}
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 pt-6">
                    
                    {/* SELECTOR DE ESTADO */}
                    <div>
                        <Label htmlFor="status-select" className="text-gray-700">Estado Actual</Label>
                        <Select
                            value={ticket.currentStatus}
                            onValueChange={(value) => updateTicket({ currentStatus: value as TicketDetail['currentStatus'] })}
                            disabled={isUpdating}
                        >
                            <SelectTrigger className="mt-1 h-10">
                                <SelectValue placeholder="Seleccionar Estado" />
                            </SelectTrigger>
                            <SelectContent>
                                {STATUS_OPTIONS.map(status => (
                                    <SelectItem key={status} value={status || ''}>
                                        {status?.replace('_', ' ')}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    {/* SELECTOR DE PRIORIDAD */}
                    <div>
                        <Label htmlFor="priority-select" className="text-gray-700">Prioridad</Label>
                        <Select
                            value={ticket.priority}
                            onValueChange={(value) => updateTicket({ priority: value as TicketDetail['priority'] })}
                            disabled={isUpdating}
                        >
                            <SelectTrigger className="mt-1 h-10">
                                <SelectValue placeholder="Seleccionar Prioridad" />
                            </SelectTrigger>
                            <SelectContent>
                                {PRIORITY_OPTIONS.map(priority => (
                                    <SelectItem key={priority} value={priority}>
                                        {priority}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                    
                    <div>
                        <Label htmlFor="assignedTo-select" className="text-gray-700">Asignado a</Label>
                        <Select
                            value={ticket.assignedToId || "UNASSIGNED"} 
                            onValueChange={(value) => updateTicket({ assignedToId: value === "UNASSIGNED" ? null : value })}
                            disabled={isUpdating}
                        >
                            <SelectTrigger className="mt-1 h-10">
                                <SelectValue placeholder="Asignar Agente" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="UNASSIGNED" className="text-gray-500 italic">
                                    Nadie (Desasignar)
                                </SelectItem>
                                {agentList.map(agent => (
                                    <SelectItem key={agent.id} value={agent.id}>
                                        {agent.name}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <Separator />
                    
                    <p className="flex items-center text-sm">
                        <User className="w-4 h-4 mr-2 text-blue-500" />
                        <strong>Solicitante:</strong> <span className="ml-2 font-medium">{ticket.requester.firstName} {ticket.requester.lastName}</span>
                    </p>
                    <p className="text-sm">
                        <strong>Agente Actual:</strong> <span className="ml-2 font-medium">{ticket.assignedTo ? `${ticket.assignedTo.firstName} ${ticket.assignedTo.lastName}` : 'Nadie'}</span>
                    </p>
                    <p className="text-sm text-gray-500">
                        Versión: <Badge variant="outline">{ticket.version}</Badge>
                    </p>
                </CardContent>
            </Card>

            {/* CARD 2: SLA TIEMPOS (sin cambios) */}
            {/* ... */}
        </div>
      </div>
    </div>
  );
};