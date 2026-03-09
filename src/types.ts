export interface Property {
  id: string;
  type: 'shop' | 'house';
  title: string;
  price: number;
  sqft: number;
  address: string;
  lat: number;
  lng: number;
  owner: string;
  contact: string;
  image: string;
  description: string;
  isNew?: boolean;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}
