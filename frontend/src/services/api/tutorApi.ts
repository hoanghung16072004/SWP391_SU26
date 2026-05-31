import axiosClient from './axiosClient';

export interface Tutor {
  id: string;
  userId: string;
  fullName: string;
  avatarUrl: string | null;
  bio: string;
  rating: number;
  reviewCount: number;
  hourlyRate: number;
  subjects: string[];
  isVerified: boolean;
}

export interface PagedResponse<T> {
  items: T[];
  total: number;
}

export interface TutorListParams {
  search?: string;
  subject?: string;
  minPrice?: number;
  maxPrice?: number;
  page?: number;
  pageSize?: number;
}

export const tutorApi = {
  getTutors: async (params: TutorListParams): Promise<PagedResponse<Tutor>> => {
    try {
      const response = await axiosClient.get<PagedResponse<Tutor>>('/tutors', { params });
      return response.data;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Không thể tải danh sách gia sư. Vui lòng thử lại sau.');
    }
  },
};