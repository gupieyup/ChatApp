import { Message } from '../../types';
import { AsyncStorageService } from './AsyncStorageService';

const MESSAGES_KEY = 'chat_messages';

export class ChatStorage {
  static async getMessages(): Promise<Message[]> {
    const messages = await AsyncStorageService.getItem<Message[]>(MESSAGES_KEY);
    return messages || [];
  }

  static async saveMessages(messages: Message[]): Promise<boolean> {
    return await AsyncStorageService.setItem(MESSAGES_KEY, messages);
  }

  static async addMessage(message: Message): Promise<boolean> {
    const messages = await this.getMessages();
    messages.push(message);
    return await this.saveMessages(messages);
  }

  static async clearMessages(): Promise<boolean> {
    return await AsyncStorageService.removeItem(MESSAGES_KEY);
  }
}