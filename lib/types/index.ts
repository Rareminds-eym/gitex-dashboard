// lib/types/index.ts

export interface User {
  id: number;
  name: string;
  email: string;
  role?: string;
}

export interface DashboardData {
  visitors: number;
  exhibitors: number;
  revenue: number;
}

export interface AuthResponse {
  user: User;
  token: string;
}