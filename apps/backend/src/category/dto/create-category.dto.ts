import {
  IsNotEmpty,
  IsString,
  MaxLength,
  IsBoolean,
  IsArray,
  IsOptional,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';
import { SLAPolicyDto } from './sla-policy.dto';
import { CategoryFieldDto } from './category-field.dto';

export class CreateCategoryDto {
  @IsNotEmpty({ message: 'El nombre de la categoría es obligatorio.' })
  @IsString({ message: 'El nombre debe ser una cadena de texto.' })
  @MaxLength(100, { message: 'El nombre no puede superar los 100 caracteres.' })
  name: string;

  @IsOptional()
  @IsString({ message: 'La descripción debe ser una cadena de texto.' })
  description?: string;

  @IsOptional()
  @IsBoolean({ message: 'isActive debe ser un valor booleano.' })
  isActive?: boolean;

  @ValidateNested()
  @Type(() => SLAPolicyDto)
  slaPolicy: SLAPolicyDto;
  @IsArray({ message: 'fields debe ser un array de campos.' })
  @ValidateNested({ each: true })
  @Type(() => CategoryFieldDto)
  fields: CategoryFieldDto[];
}
