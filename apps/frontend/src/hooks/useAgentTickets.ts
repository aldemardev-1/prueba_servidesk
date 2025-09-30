'use client';
import { useMemo } from 'react';
import { useTickets, TicketListResult, QueryParams } from './useTickets';

const MOCK_AGENT_ID = '00000000-0000-0000-0000-000000000001'; 

interface AgentTicketQuery extends Omit<QueryParams, 'assignedToId'> {
}

export const useAgentTickets = (query: AgentTicketQuery = {}): TicketListResult => {
  
  const agentId = MOCK_AGENT_ID; 

  const fullQuery: QueryParams = useMemo(() => {
    return {
      ...query,
      assignedToId: agentId,
    };
  }, [query, agentId]);

  const { tickets, total, isLoading, error } = useTickets(fullQuery);

  return { tickets, total, isLoading, error };
};