import { FieldType } from '../../entities/category-field.entity';

export class CategoryFieldResponseDto {
  name: string;
  label: string;
  type: FieldType;
  isRequired: boolean;
  metadata?: Record<string, any>;
}
