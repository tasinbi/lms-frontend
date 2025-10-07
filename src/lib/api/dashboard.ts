import { apiClient } from './client';
import { API_ENDPOINTS } from '../constants';
import type { ApiResponse } from '../../types';

// Dashboard types
export interface StudentDashboardData {
  enrolledCourses: number;
  completedCourses: number;
  inProgressCourses: number;
  totalWatchTime: number;
  recentCourses: any[];
  progressData: any[];
}

export interface TeacherDashboardData {
  totalCourses: number;
  totalStudents: number;
  totalRevenue: number;
  activeCourses: number;
  recentEnrollments: any[];
  topCourses: any[];
}

export interface AdminDashboardData {
  totalUsers: number;
  totalCourses: number;
  totalRevenue: number;
  totalEnrollments: number;
  recentUsers: any[];
  recentCourses: any[];
  stats: {
    students: number;
    teachers: number;
    admins: number;
  };
}

// Student Dashboard
export const getStudentDashboard = async (): Promise<ApiResponse<StudentDashboardData>> => {
  return apiClient.get(API_ENDPOINTS.DASHBOARD.STUDENT);
};

// Teacher Dashboard
export const getTeacherDashboard = async (): Promise<ApiResponse<TeacherDashboardData>> => {
  return apiClient.get(API_ENDPOINTS.DASHBOARD.TEACHER);
};

// Admin Dashboard
export const getAdminDashboard = async (): Promise<ApiResponse<AdminDashboardData>> => {
  return apiClient.get(API_ENDPOINTS.DASHBOARD.ADMIN);
};