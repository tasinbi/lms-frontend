// User Types
export type UserRole = 'student' | 'teacher' | 'admin';

export interface User {
  _id: string;
  email: string;
  name: string;
  phone: string;
  role: UserRole;
  profilePicture?: string;
  createdAt: string;
  updatedAt: string;
}

// Auth Types
export interface LoginRequest {
  phone: string;
}

export interface VerifyOTPRequest {
  phone: string;
  otp: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data: {
    user: User;
    token: string;
  };
}

// Course Types
export interface Course {
  _id: string;
  slug: string;
  title: string;
  description: string;
  thumbnail?: string;
  price: number;
  category: string;
  teacher: {
    _id: string;
    name: string;
  };
  lessons?: Lesson[];
  createdAt: string;
  updatedAt: string;
}

export interface Lesson {
  _id: string;
  title: string;
  description?: string;
  videoUrl?: string;
  duration?: number;
  order: number;
}

// Enrollment Types
export interface Enrollment {
  _id: string;
  user: string;
  course: Course;
  enrolledAt: string;
  progress: number;
}

// Payment Types
export interface PaymentMethod {
  _id: string;
  name: string;
  logo?: string;
  isActive: boolean;
}

// API Response Types
export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  data?: T;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}