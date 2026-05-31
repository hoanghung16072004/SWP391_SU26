import axiosClient from './axiosClient';

export const notificationApi = {
  listNotifications: (params?: Record<string, string | number | boolean>) =>
    axiosClient.get('/notifications', { params }),
  markRead: (notificationId: number) => axiosClient.put(`/notifications/${notificationId}/read`),
};
