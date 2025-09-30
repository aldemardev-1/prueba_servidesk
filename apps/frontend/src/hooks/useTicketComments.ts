import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export interface Comment {
    id: string;
    content: string;
    type: 'PUBLIC' | 'INTERNAL';
    createdAt: string;
    author: {
        id: string;
        firstName: string;
        lastName: string;
    };
    ticketId: string;
}

export interface CreateCommentPayload {
    content: string;
    ticketId: string;
    authorId: string; 
    type: 'PUBLIC' | 'INTERNAL';
}


export const useTicketComments = (ticketId: string | undefined) => {
    const [comments, setComments] = useState<Comment[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isPosting, setIsPosting] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const fetchComments = useCallback(async () => {
        if (!ticketId) return;

        try {
            setIsLoading(true);
            const response = await axios.get<Comment[]>(
                `${API_BASE_URL}/tickets/${ticketId}/comments`
            );
            setComments(response.data);
        } catch (err) {
            console.error('Error fetching comments:', err);
            setError('No se pudieron cargar los comentarios.');
        } finally {
            setIsLoading(false);
        }
    }, [ticketId]);

    useEffect(() => {
        fetchComments();
    }, [fetchComments]);

    const postComment = async (payload: Omit<CreateCommentPayload, 'ticketId' | 'authorId'> & { type: 'PUBLIC' | 'INTERNAL'}) => {
        if (!ticketId || isPosting) return false;
        
        const MOCK_AGENT_ID = '00000000-0000-0000-0000-000000000002'; 

        const fullPayload: CreateCommentPayload = {
            ...payload,
            ticketId: ticketId,
            authorId: MOCK_AGENT_ID, 
        };

        try {
            setIsPosting(true);
            setError(null);
            
            const response = await axios.post<Comment>(
                `${API_BASE_URL}/tickets/comments`, 
                fullPayload
            );
            
            setComments((prev) => [...prev, response.data].sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()));
            return true;
        } catch (err) {
            console.error('Error al publicar comentario:', err);
            setError('Fallo al publicar el comentario.');
            return false;
        } finally {
            setIsPosting(false);
        }
    };

    return { comments, isLoading, isPosting, error, fetchComments, postComment };
};