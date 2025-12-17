export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}

export interface ChatContext {
  messages: ChatMessage[];
  documentText?: string;
  imageBase64?: string;
}

export const chatStore = new Map<string, ChatContext>();
