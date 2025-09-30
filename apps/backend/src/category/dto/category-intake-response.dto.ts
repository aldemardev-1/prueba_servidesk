import { Expose, Type } from 'class-transformer';
import { FieldType } from '../../entities/category-field.entity';

class FieldDto {
  @Expose()
  name: string;

  @Expose()
  label: string;

  @Expose()
  type: FieldType;

  @Expose()
  isRequired: boolean;

  @Expose()
  metadata: Record<string, any> | null;
}

class SlaPolicyDto {
  @Expose()
  firstResponseTargetMinutes: number;

  @Expose()
  resolutionTargetMinutes: number;
}

export class CategoryIntakeResponseDto {
  @Expose()
  id: string;

  @Expose()
  name: string;

  @Expose()
  @Type(() => FieldDto)
  fields: FieldDto[];

  @Expose()
  @Type(() => SlaPolicyDto)
  slaPolicy: SlaPolicyDto;
}
