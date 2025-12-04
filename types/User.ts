export interface User {
  username: string;
  password: string;
  createdAt: string;
  avatar?: string;
}

export interface AuthUser {
  username: string;
  isAuthenticated: boolean;
}