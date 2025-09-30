'use client';

import React, { useState } from 'react';
import { useTicketComments, Comment } from '@/hooks/useTicketComments';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { Loader2, Send, MessageSquare, AlertCircle } from 'lucide-react';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';

interface TicketCommentsSectionProps {
    ticketId: string;
}

const formatDate = (dateString: string) => new Date(dateString).toLocaleString('es-CO');

const CommentItem: React.FC<{ comment: Comment }> = ({ comment }) => (
    <div className={`p-4 rounded-lg mb-3 ${comment.type === 'INTERNAL' ? 'bg-yellow-50 border border-yellow-200' : 'bg-white border'}`}>
        <div className="flex justify-between items-center text-sm mb-2">
            <div className="font-semibold text-gray-700">
                {comment.author.firstName} {comment.author.lastName}
                <Badge 
                    className="ml-2" 
                    variant={comment.type === 'INTERNAL' ? 'warning' : 'info'}
                >
                    {comment.type === 'INTERNAL' ? 'Nota Interna' : 'Respuesta Pública'}
                </Badge>
            </div>
            <span className="text-xs text-gray-500">{formatDate(comment.createdAt)}</span>
        </div>
        <p className="whitespace-pre-wrap text-gray-800">{comment.content}</p>
    </div>
);


export const TicketCommentsSection: React.FC<TicketCommentsSectionProps> = ({ ticketId }) => {
    const { comments, isLoading, isPosting, error, postComment } = useTicketComments(ticketId);
    const [newComment, setNewComment] = useState('');
    const [commentType, setCommentType] = useState<'PUBLIC' | 'INTERNAL'>('INTERNAL');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newComment.trim()) return;

        const success = await postComment({ content: newComment.trim(), type: commentType });
        if (success) {
            setNewComment('');
            setCommentType('INTERNAL');
        }
    };

    return (
        <Card className="shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-2xl font-bold text-gray-800 flex items-center">
                    <MessageSquare className="w-5 h-5 mr-3 text-blue-600" />
                    Actividad y Comentarios
                </CardTitle>
            </CardHeader>
            <CardContent>
                
                <form onSubmit={handleSubmit} className="mb-6 p-4 border rounded-lg bg-gray-50">
                    <Textarea
                        placeholder="Escribe una nota interna o una respuesta al cliente..."
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        rows={4}
                        className="mb-3"
                        disabled={isPosting}
                    />

                    <div className="flex justify-between items-center">

                        <RadioGroup 
                            defaultValue="INTERNAL" 
                            value={commentType} 
                            onValueChange={(value: string ) => setCommentType(value as 'PUBLIC' | 'INTERNAL')}
                            className="flex space-x-4"
                            disabled={isPosting}
                        >
                            <div className="flex items-center space-x-2">
                                <RadioGroupItem value="INTERNAL" id="r1" />
                                <Label htmlFor="r1" className="text-sm">Nota Interna</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                                <RadioGroupItem value="PUBLIC" id="r2" />
                                <Label htmlFor="r2" className="text-sm">Respuesta al Cliente (Pública)</Label>
                            </div>
                        </RadioGroup>
                        
                        {/* Botón de Envío */}
                        <Button type="submit" disabled={isPosting || !newComment.trim()}>
                            {isPosting ? (
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            ) : (
                                <Send className="mr-2 h-4 w-4" />
                            )}
                            {isPosting ? 'Publicando...' : 'Publicar'}
                        </Button>
                    </div>

                    {error && (
                        <p className="text-sm text-red-500 mt-2 flex items-center"><AlertCircle className='w-4 h-4 mr-1' /> {error}</p>
                    )}
                </form>

                <Separator className="mb-4" />

                {/* Lista de Comentarios */}
                <h3 className="text-lg font-semibold mb-3">Historial ({comments.length})</h3>
                {isLoading && (
                    <div className="text-center text-gray-500 py-6 flex items-center justify-center">
                        <Loader2 className="h-5 w-5 mr-2 animate-spin" /> Cargando historial...
                    </div>
                )}
                {!isLoading && comments.length === 0 && (
                    <p className="text-gray-500 italic">No hay historial ni comentarios aún.</p>
                )}
                
                <div className="space-y-3">
                    {comments.map((comment) => (
                        <CommentItem key={comment.id} comment={comment} />
                    ))}
                </div>
            </CardContent>
        </Card>
    );
};