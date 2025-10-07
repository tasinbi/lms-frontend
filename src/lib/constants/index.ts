export const APP_NAME = 'LMS Platform';

export const USER_ROLES = {
  STUDENT: 'student',
  TEACHER: 'teacher',
  ADMIN: 'admin',
} as const;

export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  COURSES: '/courses',
  STUDENT_DASHBOARD: '/dashboard/student',
  TEACHER_DASHBOARD: '/dashboard/teacher',
  ADMIN_DASHBOARD: '/dashboard/admin',
} as const;

export const API_ENDPOINTS = {
  AUTH: {
    SEND_OTP: '/auth/send-otp',
    VERIFY_OTP: '/auth/verify-otp',
  },
  PROFILE: {
    GET: '/profile',
    UPDATE: '/profile',
    DELETE: '/profile',
  },
  COURSES: {
    LIST: '/courses',
    CATEGORIES: '/courses/categories',
    DETAIL: (slug: string) => `/courses/${slug}`,
    MY_COURSES: '/courses/teacher/my-courses',
    CREATE: '/courses',
    UPDATE: (id: string) => `/courses/${id}`,
    DELETE: (id: string) => `/courses/${id}`,
  },
  PAYMENT: {
    METHODS: '/payment/methods',
    INITIATE: '/payment/initiate',
    MY_ENROLLMENTS: '/payment/my-enrollments',
    ENROLLMENT_STATUS: (courseId: string) => `/payment/enrollment-status/${courseId}`,
  },
  DASHBOARD: {
    STUDENT: '/dashboard/student',
    TEACHER: '/dashboard/teacher',
    ADMIN: '/dashboard/admin',
  },
  PROGRESS: {
    UPDATE_LESSON: '/progress/lesson',
    GET_COURSE: (courseId: string) => `/progress/course/${courseId}`,
    GET_LESSON: (lessonId: string) => `/progress/lesson/${lessonId}`,
    COMPLETE_LESSON: (lessonId: string) => `/progress/lesson/${lessonId}/complete`,
    STATISTICS: '/progress/statistics',
    OVERVIEW: '/progress/overview',
  },
} as const;