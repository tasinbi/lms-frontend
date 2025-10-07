import { apiClient } from './client';
import type { ApiResponse } from '../../types';

export interface Category {
  id: number;
  name: string;
  slug: string;
  description?: string;
  is_active?: boolean;
  created_at?: string;
  updated_at?: string;
}

export const getCategories = async (): Promise<ApiResponse<Category[]>> => {
  return apiClient.get('/courses/categories');
};

export const createCategory = async (data: {
  name: string;
  description?: string;
}): Promise<ApiResponse<Category>> => {
  return apiClient.post('/categories', data);
};

export const updateCategory = async (
  id: number,
  data: Partial<Category>
): Promise<ApiResponse> => {
  return apiClient.put(`/categories/${id}`, data);
};

export const deleteCategory = async (id: number): Promise<ApiResponse> => {
  return apiClient.delete(`/categories/${id}`);
};