export interface Message {
  id: string;
  text: string;
  sender: string;
  timestamp: string;
  type: 'text' | 'image';
  imageUri?: string;
  imageData?: string;
}