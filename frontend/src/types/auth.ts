export interface AuthUser {
  userId: number;
  role: 'Guest' | 'Student' | 'Parent' | 'Tutor' | 'Admin';
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  fullName: string;
  email: string;
  password: string;
  role: 'Student' | 'Parent' | 'Tutor';
}

export interface AuthResponse {
  token: string;
  expiresAt: string;
  user: AuthUser;
}
