export interface User {
  _id: string;
  email: string;
  role: 'free' | 'premium';
  name?: string;
  subscription?: string;
}

export interface Task {
  _id: string;
  title: string;
  description?: string;
  dueDate?: string;
  status: 'todo' | 'in-progress' | 'completed';
  timeSpent: number;
  user: string;
  createdAt: string;
  updatedAt: string;
}

export interface Subscription {
  _id: string;
  user: string;
  plan: 'free' | 'premium';
  status: 'active' | 'inactive' | 'canceled';
  currentPeriodEnd: string;
}

export interface AIResponse {
  summary: string;
  insights: string[];
  data?: any;
  success: boolean;
}