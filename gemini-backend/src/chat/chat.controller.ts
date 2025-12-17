import {
  Controller,
  Post,
  Body,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ChatService } from './chat.service';
import { ChatDto } from './dto/chat.dto';

@Controller()
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  @Post('new-chat')
  newChat() {
    return { chatId: this.chatService.createNewChat() };
  }

  @Post('chat')
  async chat(@Body() body: ChatDto) {
    const reply = await this.chatService.sendMessage(body.chatId, body.message);
    return { reply };
  }

  @Post('upload')
  @UseInterceptors(FileInterceptor('file'))
  async upload(
    @UploadedFile() file: Express.Multer.File,
    @Body('chatId') chatId: string,
  ) {
    await this.chatService.handleFileUpload(chatId, file);
    return { success: true };
  }
}
