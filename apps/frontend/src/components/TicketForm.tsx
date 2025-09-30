'use client';
import { useState, useMemo } from 'react';
import axios from 'axios';
import { useIntakeCategories } from '@/hooks/useIntakeCategories';
import { DynamicFieldRenderer } from './DynamicFieldRenderer';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

interface CreateTicketPayload {
  categoryId: string;
  title: string;
  dynamicFieldsData: Record<string, any>;
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
export const TicketForm: React.FC = () => {
  const { categories, isLoading, error: fetchError } = useIntakeCategories();
  const [formData, setFormData] = useState<CreateTicketPayload>({
    categoryId: '',
    title: '',
    dynamicFieldsData: {},
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  const selectedCategory = useMemo(() => {
    return categories.find(c => c.id === formData.categoryId);
  }, [formData.categoryId, categories]);

  if (isLoading) return <div className="p-8 text-center">Cargando la configuración de tickets...</div>;
  if (fetchError) return <div className="p-8 text-center text-red-600 font-semibold">{fetchError}</div>;


  const handleCategoryChange = (categoryId: string) => {
    setFormData({
      categoryId,
      title: '', 
      dynamicFieldsData: {},
    });
    setMessage(null);
  };

  const handleDynamicFieldChange = (name: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      dynamicFieldsData: {
        ...prev.dynamicFieldsData,
        [name]: value,
      },
    }));
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage(null);

    if (!formData.categoryId || !formData.title.trim()) {
      setMessage({ type: 'error', text: 'Debe seleccionar una categoría y proporcionar un título.' });
      setTimeout(() =>{
        setFormData({ categoryId: '', title: '', dynamicFieldsData: {} }); 
        setIsSubmitting(false);
        setMessage(null);
      }, 3000);
    }

    try {
      const payload: CreateTicketPayload = {
          ...formData,
          title: formData.title.trim(),
      };
      
      const response = await axios.post(`${API_BASE_URL}/tickets`, payload);
      
      setMessage({ 
        type: 'success', 
        text: `Ticket #${response.data.id.substring(0, 8)} creado. La primera respuesta es esperada antes de: ${new Date(response.data.firstResponseTargetAt).toLocaleString('es-CO')}` 
      });
      setFormData({ categoryId: '', title: '', dynamicFieldsData: {} }); 
    } catch (error) {
      let errorMessage = 'Error desconocido al crear el ticket.';
      if (axios.isAxiosError(error) && error.response?.data) {
          const apiMessage = error.response.data.message;
          errorMessage = Array.isArray(apiMessage) ? apiMessage.join('; ') : apiMessage;
      }
      setMessage({ type: 'error', text: `Error: ${errorMessage}` });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form 
      onSubmit={handleSubmit} 
      className="space-y-6 max-w-xl mx-auto p-8 bg-white shadow-2xl rounded-xl border border-gray-100"
    >
      <h1 className="text-3xl font-extrabold text-gray-900 border-b pb-3 mb-4">Mesa de Servicio Pro</h1>
      {message && (
        <Alert variant={message.type === 'error' ? "destructive" : "default"}>
          <AlertTitle className="capitalize">{message.type === 'error' ? '¡Fallo en el envío!' : '¡Éxito!'}</AlertTitle>
          <AlertDescription>{message.text}</AlertDescription>
        </Alert>
      )}

      <div className="space-y-2">
        <Label htmlFor="category">Categoría de la Solicitud</Label>
        <Select 
          onValueChange={handleCategoryChange} 
          value={formData.categoryId} 
          disabled={isSubmitting || categories.length === 0}
        >
          <SelectTrigger id="category">
            <SelectValue placeholder="Seleccione el tipo de solicitud (Bug, Feature, etc.)" />
          </SelectTrigger>
          <SelectContent>
            {categories.map(c => (
              <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {selectedCategory && (
        <>
          <div className="text-sm text-gray-700 p-3 border-l-4 border-blue-600 bg-blue-50 rounded-md">
            <span className="font-semibold text-blue-800">Compromiso SLA:</span>
            <ul className='list-disc list-inside mt-1'>
                <li>Primer Respuesta: **{selectedCategory?.sla?.firstResponseTimeTargetMinutes} minutos**</li>
                <li>Tiempo de Resolución: **{selectedCategory?.sla?.resolutionTimeTargetMinutes} minutos**</li>
            </ul>
          </div>
        
          <div className="space-y-2">
            <Label htmlFor="title">Título del Ticket</Label>
            <Input
              id="title"
              type="text"
              placeholder="Resumen claro del problema o solicitud"
              value={formData.title}
              onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
              disabled={isSubmitting}
            />
          </div>

          <h2 className="text-xl font-semibold pt-4 mt-4 border-t text-gray-700">Detalles Específicos Requeridos</h2>
          {selectedCategory.fields.map(field => (
            <DynamicFieldRenderer
              key={field.name}
              {...field}
              value={formData.dynamicFieldsData[field.name]}
              onChange={(val) => handleDynamicFieldChange(field.name, val)}
            />
          ))}

          <Button type="submit" className="w-full text-gray-700  h-12 text-lg" disabled={isSubmitting}>
            {isSubmitting ? 'Enviando Solicitud...' : 'Crear Ticket'}
          </Button>
        </>
      )}
    </form>
  );
};

export default TicketForm;