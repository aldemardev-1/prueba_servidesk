import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { Ticket } from './useTickets';

type UserInfo = {
    id: string; 
    firstName: string;
    lastName: string;
    email: string;
};

export type TicketUpdatePayload = {
    currentStatus?: 'NEW' | 'PENDING' | 'IN_PROGRESS' | 'RESOLVED' | 'CLOSED' | 'CANCELLED';
    priority?: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
    assignedToId?: string | null;
    version: number;
};

export type TicketDetail = Omit<Ticket, 'status'> & {
    currentStatus: TicketUpdatePayload['currentStatus'];
    priority: TicketUpdatePayload['priority'];
    assignedTo: UserInfo | null;
    assignedToId: string | null;
    version: number;
    dynamicFieldsData: Record<string, any>;
    requester: UserInfo; 
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export const useTicketDetail = (ticketId: string | undefined) => {
    const [ticket, setTicket] = useState<TicketDetail | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isUpdating, setIsUpdating] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchTicket = useCallback(async () => {
      if (!ticketId) {
          setIsLoading(false);
          return;
      }
      try {
        setIsLoading(true);
        setError(null);
        const response = await axios.get<TicketDetail>(
          `${API_BASE_URL}/tickets/${ticketId}`,
        );
        setTicket(response.data);
      } catch (err) {
        console.error(`Error fetching ticket ${ticketId}:`, err);
        if (axios.isAxiosError(err) && err.response?.status === 404) {
             setError('El ticket solicitado no existe.');
        } else {
             setError('No se pudo cargar el detalle del ticket. Asegúrese de que el backend está corriendo.');
        }
      } finally {
        setIsLoading(false);
      }
    }, [ticketId]);

    useEffect(() => {
        fetchTicket();
    }, [fetchTicket]);
    const updateTicket = async (payload: Partial<Omit<TicketUpdatePayload, 'version'>>) => {
        if (!ticket || isUpdating) return false;
        const updatePayload: TicketUpdatePayload = {
            ...payload as any,
            version: ticket.version,
        };
        
        try {
            setIsUpdating(true);
            setError(null);
            const response = await axios.patch<TicketDetail>(
                `${API_BASE_URL}/tickets/${ticket.id}`,
                updatePayload,
            );
            setTicket(response.data); 
            return true;
        } catch (err) {
            console.error('Error al actualizar el ticket:', err);
            
            if (axios.isAxiosError(err) && err.response?.status === 409) {
                 setError('Conflicto de Versión: Otro agente actualizó el ticket. Por favor, recarga para ver los cambios y reintentar.');
            } else {
                 setError('Fallo al actualizar el ticket. Inténtalo de nuevo.');
            }
            return false;
        } finally {
            setIsUpdating(false);
        }
    };
    
    return { ticket, isLoading, isUpdating, error, updateTicket, fetchTicket };
};