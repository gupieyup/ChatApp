import { useState, useEffect } from 'react';
import { Message } from '../types';
import { ChatStorage } from '../services/storage/ChatStorage';

export const useChat = (username: string) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadMessages();
  }, []);

  const loadMessages = async () => {
    try {
      const loadedMessages = await ChatStorage.getMessages();
      setMessages(loadedMessages);
    } catch (error) {
      console.error('Error loading messages:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const sendMessage = async (text: string) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      text,
      sender: username,
      timestamp: new Date().toISOString(),
      type: 'text',
    };

    const updatedMessages = [...messages, newMessage];
    setMessages(updatedMessages);
    await ChatStorage.saveMessages(updatedMessages);
  };

  const sendImage = async (imageUri: string, imageData: string) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      text: '',
      sender: username,
      timestamp: new Date().toISOString(),
      type: 'image',
      imageUri,
      imageData,
    };

    const updatedMessages = [...messages, newMessage];
    setMessages(updatedMessages);
    await ChatStorage.saveMessages(updatedMessages);
  };

  const clearMessages = async () => {
    setMessages([]);
    await ChatStorage.clearMessages();
  };

  return {
    messages,
    isLoading,
    sendMessage,
    sendImage,
    clearMessages,
  };
};