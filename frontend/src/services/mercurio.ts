import { api } from './api';

export interface NewsItem {
  id: number;
  title: string;
  summary: string;
  content: string;
  image?: string;
  image_url?: string;
  category: string;
  source: string;
  published_at: string;
  ai_insight?: string;
  author?: number;
  author_details?: {
    id: number;
    username: string;
    first_name: string;
    last_name: string;
    avatar?: string;
    initials: string;
  };
  comments_count: number;
}

export interface NewsComment {
  id: number;
  article: number;
  author: number;
  author_details: {
    id: number;
    username: string;
    first_name: string;
    last_name: string;
    avatar?: string;
    initials: string;
  };
  content: string;
  created_at: string;
}

export interface LiveConfig {
  id: number;
  video_url: string;
  chat_url?: string;
  is_active: boolean;
  updated_at: string;
}

export const mercurioService = {
  // Lista todas as notícias com filtro de categoria opcional
  getNews: async (category: string = ''): Promise<NewsItem[]> => {
    const response = await api.get('/news/', {
      params: { category: category !== 'todas' && category !== 'últimas' ? category : '' }
    });
    return response.data;
  },

  // Obtém o detalhe de uma notícia
  getNewsDetail: async (id: string | number): Promise<NewsItem> => {
    const response = await api.get(`/news/${id}/`);
    return response.data;
  },

  // Cria uma nova notícia (apenas admins)
  createNews: async (formData: FormData): Promise<NewsItem> => {
    const response = await api.post('/news/', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  },

  // Edita uma notícia existente (apenas admins)
  updateNews: async (id: string | number, formData: FormData): Promise<NewsItem> => {
    const response = await api.put(`/news/${id}/`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  },

  // Exclui uma notícia (apenas admins)
  deleteNews: async (id: string | number): Promise<any> => {
    const response = await api.delete(`/news/${id}/`);
    return response.data;
  },

  // Lista comentários de uma notícia
  getComments: async (articleId: string | number): Promise<NewsComment[]> => {
    const response = await api.get(`/news/${articleId}/comments/`);
    return response.data;
  },

  // Adiciona um comentário
  postComment: async (articleId: string | number, content: string): Promise<NewsComment> => {
    const response = await api.post(`/news/${articleId}/comments/`, { content });
    return response.data;
  },

  // Obtém a configuração da transmissão ao vivo ativa
  getLiveConfig: async (): Promise<LiveConfig> => {
    const response = await api.get('/news/live/');
    return response.data;
  },

  // Atualiza os links da transmissão ao vivo (apenas admins)
  updateLiveConfig: async (videoUrl: string, chatUrl: string): Promise<LiveConfig> => {
    const response = await api.post('/news/live/', {
      video_url: videoUrl,
      chat_url: chatUrl
    });
    return response.data;
  }
};