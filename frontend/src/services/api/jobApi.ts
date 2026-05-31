import axiosClient from './axiosClient';
import { JobPostDetails } from '../../types/job';

export const jobApi = {
  listJobPosts: (params?: Record<string, string | number>) => axiosClient.get('/job-posts', { params }),
  getJobPost: (jobPostId: number) => axiosClient.get<JobPostDetails>(`/job-posts/${jobPostId}`),
  createJobPost: (payload: Record<string, unknown>) => axiosClient.post('/job-posts', payload),
};
