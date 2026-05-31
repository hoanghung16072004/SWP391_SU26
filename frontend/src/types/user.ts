export interface UserProfile {
  userId: number;
  fullName: string;
  email: string;
  role: 'Student' | 'Parent' | 'Tutor' | 'Admin';
  avatar?: string;
}
