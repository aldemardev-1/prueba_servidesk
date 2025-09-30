import { IsUUID, IsString, IsNotEmpty, IsObject } from 'class-validator';

export class CreateTicketDto {
  @IsUUID()
  @IsNotEmpty({ message: 'La categoría es obligatoria.' })
  categoryId: string;

  @IsString()
  @IsNotEmpty({ message: 'El título del ticket no puede estar vacío.' })
  title: string;

  @IsObject()
  dynamicFieldsData: Record<string, any>;
}
