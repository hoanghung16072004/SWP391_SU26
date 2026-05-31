import axiosClient from './axiosClient';
import { CourseDetail } from '../../types/course';

export const courseApi = {
  listCourses: () => axiosClient.get('/courses'),
  getCourse: (courseId: number) => axiosClient.get<CourseDetail>(`/courses/${courseId}`),
  createCourse: (payload: Record<string, unknown>) => axiosClient.post('/courses', payload),
};
