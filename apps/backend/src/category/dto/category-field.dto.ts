import {
  IsNotEmpty,
  IsString,
  IsEnum,
  IsBoolean,
  IsOptional,
  IsObject,
} from 'class-validator';
import { FieldType } from '../../entities/category-field.entity';

export class CategoryFieldDto {
  @IsNotEmpty({ message: 'El nombre del campo es requerido.' })
  @IsString({ message: 'El nombre del campo debe ser una cadena de texto.' })
  name: string;

  @IsNotEmpty({ message: 'La etiqueta del campo es requerida.' })
  @IsString({ message: 'La etiqueta debe ser una cadena de texto.' })
  label: string;

  @IsNotEmpty({ message: 'El tipo de campo es requerido.' })
  @IsEnum(FieldType, { message: 'El tipo de campo no es válido.' })
  type: FieldType;

  @IsBoolean({ message: 'isRequired debe ser un booleano.' })
  isRequired: boolean;

  @IsOptional()
  @IsObject({ message: 'metadata debe ser un objeto.' })
  metadata?: Record<string, any> | null;
}
