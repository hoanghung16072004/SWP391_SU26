import axiosClient from './axiosClient';

export const chatApi = {
  listConversations: (page?: number, pageSize?: number) =>
    axiosClient.get('/chat/conversations', { params: { page, pageSize } }),
  getMessages: (conversationId: number, page?: number, pageSize?: number) =>
    axiosClient.get(`/chat/conversations/${conversationId}/messages`, {
      params: { page, pageSize },
    }),
  sendMessage: (conversationId: number, content: string) =>
    axiosClient.post(`/chat/conversations/${conversationId}/messages`, { content }),
};
