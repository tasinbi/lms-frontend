import { apiClient } from './client';
import { API_ENDPOINTS } from '../constants';
import type { ApiResponse } from '../../types';

export interface Course {
  id: number;
  title: string;
  slug: string;
  description: string;
  short_description?: string;
  thumbnail?: string;
  price: number;
  discount_price?: number;
  category_name?: string;
  category_slug?: string;
  teacher_name?: string;
  course_type?: string;
  video_url?: string;
  live_class_schedule?: any[];
  duration?: number;
  created_at: string;
}

export interface CoursesResponse {
  courses: Course[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
  };
  filters?: any;
}

// Get all courses with filters
export const getCourses = async (params?: {
  page?: number;
  limit?: number;
  category?: string;
  search?: string;
}): Promise<ApiResponse<CoursesResponse>> => {
  return apiClient.get('/courses', { params });
};

// Get course by slug
export const getCourseBySlug = async (slug: string): Promise<ApiResponse<Course>> => {
  return apiClient.get(`/courses/${slug}`);
};

// Get categories
export const getCategories = async (): Promise<ApiResponse<any[]>> => {
  return apiClient.get('/categories');
};

// Enroll in course (student)
export const enrollInCourse = async (courseId: string): Promise<ApiResponse> => {
  return apiClient.post('/payment/initiate', { courseId });
};

// Get my enrolled courses
export const getMyEnrolledCourses = async (): Promise<ApiResponse<Course[]>> => {
  return apiClient.get('/payment/my-enrollments');
};