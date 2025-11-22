export interface Opportunity {
  id: string;
  title: string;
  description: string;
  type: 'scholarship' | 'internship';
  organization: string;
  location: string;
  country: string;
  deadline?: string;
  url: string;
  tags: string[];
  eligibility?: string;
  funding?: string;
  duration?: string;
  requirements?: string[];
  source: string;
  createdAt: string;
  updatedAt: string;
}

export interface FilterOptions {
  type?: 'scholarship' | 'internship' | 'all';
  country?: string;
  search?: string;
  tags?: string[];
}

export interface TelegramMessage {
  chat_id: number;
  message_id: number;
  text?: string;
  date: number;
}
