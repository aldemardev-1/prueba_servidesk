'use client';
import { useState, useEffect, useMemo } from 'react';
import axios, { AxiosResponse } from 'axios';
import { TicketResponse } from '@/types/tickets-http-response';

export type CurrentStatus = 'NEW' | 'PENDING' | 'IN_PROGRESS' | 'RESOLVED' | 'CLOSED' | 'CANCELLED' | 'URGENT'; 
export type Priority ='LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';

export interface Ticket {
  id: string;
  title: string;
  currentStatus: CurrentStatus; 
  priority: Priority;
  createdAt: Date;
  firstResponseTargetAt: Date;
  resolutionTargetAt: Date;
  assignedToId: string | null; 
  category: {
    name: string;
    slaPolicy: {
      firstResponseTargetMinutes: number;
    };
  };
  requester: {
    firstName: string;
    lastName: string;
    email: string;
  };
}

export interface QueryParams {
  page?: number;
  limit?: number;
  assignedToId?: string;
  currentStatus?: CurrentStatus;
}

export interface TicketListResult {
  tickets: Ticket[];
  total: number;
  isLoading: boolean;
  error: string | null;
  currentStatus?: CurrentStatus; 
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

const buildQueryString = (params: QueryParams): string => {
  const parts: string[] = [];
  
  for (const key of Object.keys(params) as Array<keyof QueryParams>) {
    const value = params[key];
    if (value !== undefined && value !== null) { 
        parts.push(`${key}=${encodeURIComponent(value!)}`); 
    }
  }
  return parts.length > 0 ? `?${parts.join('&')}` : '';
};



export const useTickets = (query: QueryParams = {}): TicketListResult => {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [total, setTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const queryString = useMemo(() => buildQueryString(query), [query]);

  useEffect(() => {
    const fetchTickets = async () => {
      setIsLoading(true);
      try {

        const response: TicketResponse = await axios.get(
          `${API_BASE_URL}/tickets${queryString}`,
        );
        
        const { tickets, total } = response.data;
        setTickets(tickets);
        setTotal(total);
        setError(null);
        
      } catch (err) {
        console.error('Error fetching tickets:', err);
        setError('No se pudieron cargar los tickets. Verifique la conexión API.');
        setTickets([]);
        setTotal(0);
      } finally {
        setIsLoading(false);
      }
    };

    fetchTickets();
  }, [queryString]);

  return { tickets, total, isLoading, error };
};