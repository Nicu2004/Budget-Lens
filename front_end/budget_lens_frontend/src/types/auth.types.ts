// src/types/auth.types.ts
export interface User {
  id: string | number;
  name: string;
  email: string;
  // Add this line so TypeScript knows the photo URL is a valid property:
  photoUrl?: string; 
}

export interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
}

export interface AuthActions {
  login: (user: User, token: string) => void
  logout: () => void
  updateUser: (updates: Partial<User>) => void
}

export type AuthStore = AuthState & AuthActions

export interface SignInCredentials {
  email: string
  password: string
}

export interface SignUpCredentials {
  name: string
  email: string
  password: string
}

export interface AuthResult {
  success: boolean
  error?: string
}