import { IsNotEmpty, IsNumber, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class SLAPolicyDto {
  @IsNotEmpty({ message: 'El nombre de la política SLA no puede estar vacío.' })
  name: string;
  @IsNotEmpty({ message: 'Se requiere un objetivo de primera respuesta.' })
  @IsNumber(
    {},
    { message: 'El objetivo de primera respuesta debe ser un número.' },
  )
  @Min(1, {
    message:
      'El objetivo de primera respuesta debe ser mayor a cero (en minutos).',
  })
  @Type(() => Number)
  firstResponseTargetMinutes: number;

  @IsNotEmpty({ message: 'Se requiere un objetivo de resolución.' })
  @IsNumber({}, { message: 'El objetivo de resolución debe ser un número.' })
  @Min(1, {
    message: 'El objetivo de resolución debe ser mayor a cero (en minutos).',
  })
  @Type(() => Number)
  resolutionTargetMinutes: number;
}
