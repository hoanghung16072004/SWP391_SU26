import axiosClient from './axiosClient';

export const verificationApi = {
  submitVerification: (tutorId: number, payload: FormData) =>
    axiosClient.post(`/tutors/${tutorId}/verification`, payload, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  listVerificationRequests: () => axiosClient.get('/admin/verification-requests'),
  updateVerificationRequest: (requestId: number, payload: Record<string, unknown>) =>
    axiosClient.put(`/admin/verification-requests/${requestId}`, payload),
};
