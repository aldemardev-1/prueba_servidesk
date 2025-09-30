'use client';
import { useState, useEffect } from 'react';
import axios from 'axios';
// import { ITicket } from '@servicedesk-pro/shared/src'; 


interface CategoryIntake {
    id: string;
    name: string;
    fields: Array<{
        name: string;
        label: string;
        type: 'text' | 'number' | 'date' | 'select' | 'textarea';
        isRequired: boolean;
        metadata?: { options: string[] };
    }>;
    sla: {
        firstResponseTimeTargetMinutes: number;
        resolutionTimeTargetMinutes: number;
    };
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export const useIntakeCategories = () => {
  const [categories, setCategories] = useState<CategoryIntake[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axios.get<CategoryIntake[]>(
          `${API_BASE_URL}/categories/intake`,
        );
        setCategories(response.data);
      } catch (err) {
        console.error('Error fetching categories:', err);
        setError('No se pudieron cargar las categorías de ticket.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchCategories();
  }, []);

  return { categories, isLoading, error };
};