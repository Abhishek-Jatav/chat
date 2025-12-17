import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { chatStore } from './chat.store';
import { randomUUID } from 'crypto';
import * as pdfParse from 'pdf-parse';

@Injectable()
export class ChatService {
  private genAI;

  // constructor(private configService: ConfigService) {
  //   const apiKey = this.configService.get<string>('GEMINI_API_KEY');

  //   if (apiKey) {
  //     this.genAI = new GoogleGenerativeAI(apiKey);
  //   }
  // }

  constructor(private configService: ConfigService) {
    const apiKey = this.configService.get<string>('GEMINI_API_KEY');

    console.log('GEMINI KEY LOADED:', apiKey ? 'YES' : 'NO');

    if (apiKey) {
      this.genAI = new GoogleGenerativeAI(apiKey);
    }
  }

  createNewChat() {
    const chatId = randomUUID();

    chatStore.set(chatId, {
      messages: [],
      documentText: '',
      imageBase64: '',
    });

    return chatId;
  }

  async sendMessage(chatId: string, message: string) {
    const chat = chatStore.get(chatId);
    if (!chat) throw new Error('Invalid chatId');

    chat.messages.push({ role: 'user', content: message });

    // 🔹 MOCK MODE
    if (!this.genAI) {
      const reply = 'Mock response (Gemini API not configured)';
      chat.messages.push({ role: 'model', content: reply });
      return reply;
    }

    // 🔹 REAL GEMINI MODE
    const model = this.genAI.getGenerativeModel({
      model: 'gemini-pro',
    });

    const contents: any[] = [];

    if (chat.documentText) {
      contents.push({
        role: 'user',
        parts: [{ text: `Document Context:\n${chat.documentText}` }],
      });
    }

    if (chat.imageBase64) {
      contents.push({
        role: 'user',
        parts: [
          {
            inlineData: {
              mimeType: 'image/png',
              data: chat.imageBase64,
            },
          },
        ],
      });
    }

    chat.messages.forEach((m) => {
      contents.push({
        role: m.role === 'user' ? 'user' : 'model',
        parts: [{ text: m.content }],
      });
    });

    const result = await model.generateContent({ contents });
    const reply = result.response.text();

    chat.messages.push({ role: 'model', content: reply });

    return reply;
  }

  async handleFileUpload(chatId: string, file: Express.Multer.File) {
    const chat = chatStore.get(chatId);
    if (!chat) throw new Error('Invalid chatId');
    if (!file) {
      throw new Error('No file uploaded');
    }
    const mime = file.mimetype;

    // PDF
    if (mime === 'application/pdf') {
      // eslint-disable-next-line @typescript-eslint/no-var-requires
      const pdfParse = require('pdf-parse');

      const data = await pdfParse(file.buffer);
      chat.documentText = data.text;
      return;
    }

    // TXT
    if (mime === 'text/plain') {
      chat.documentText = file.buffer.toString('utf-8');
      return;
    }

    // Image
    if (mime === 'image/png' || mime === 'image/jpeg') {
      chat.imageBase64 = file.buffer.toString('base64');
      return;
    }

    throw new Error('Unsupported file type');
  }
}
