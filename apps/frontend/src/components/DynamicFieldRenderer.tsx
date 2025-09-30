import React from 'react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface FieldProps {
  name: string;
  label: string;
  type: 'text' | 'number' | 'date' | 'select' | 'textarea';
  isRequired: boolean;
  metadata?: { options: string[] };
  value: any;
  onChange: (value: any) => void;
}

export const DynamicFieldRenderer: React.FC<FieldProps> = ({
  name,
  label,
  type,
  isRequired,
  metadata,
  value,
  onChange,
}) => {
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    let newValue: any = e.target.value;
    
    if (type === 'number') {
      newValue = parseFloat(newValue) || ''; 
    }
    onChange(newValue);
  };

  const renderInput = () => {
    switch (type) {
      case 'select':
        return (
          <Select onValueChange={onChange} value={String(value)}>
            <SelectTrigger>
              <SelectValue placeholder={`Seleccione ${label}`} />
            </SelectTrigger>
            <SelectContent>
              {metadata?.options?.map(option => (
                <SelectItem key={option} value={option}>{option}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        );
      case 'textarea':
        return (
          <Textarea
            id={name}
            value={value || ''}
            onChange={handleInputChange}
            rows={4}
          />
        );
      case 'number':
        return (
          <Input
            id={name}
            type="number"
            value={value || ''}
            onChange={handleInputChange}
          />
        );
      case 'date':
        return (
          <Input
            id={name}
            type="date"
            value={value || ''}
            onChange={handleInputChange}
          />
        );
      case 'text':
      default:
        return (
          <Input
            id={name}
            type="text"
            value={value || ''}
            onChange={handleInputChange}
          />
        );
    }
  };

  return (
    <div className="space-y-2">
      <Label htmlFor={name}>
        {label}
        {isRequired && <span className="text-red-500 ml-1">*</span>}
      </Label>
      {renderInput()}
    </div>
  );
};