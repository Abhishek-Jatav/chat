import { IsString } from 'class-validator';

export class ChatDto {
  @IsString()
  chatId: string;

  @IsString()
  message: string;
}
