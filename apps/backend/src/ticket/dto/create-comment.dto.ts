import { IsNotEmpty, IsString, IsIn, IsUUID } from 'class-validator';

export class CreateCommentDto {
  @IsNotEmpty()
  @IsString()
  content: string;

  @IsNotEmpty()
  @IsUUID()
  ticketId: string;

  @IsNotEmpty()
  @IsUUID()
  authorId: string;

  @IsIn(['PUBLIC', 'INTERNAL'])
  type: 'PUBLIC' | 'INTERNAL';
}
