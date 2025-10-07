import { Routes, Route, Navigate } from 'react-router-dom';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/auth/LoginPage';
import { OTPVerifyPage } from '../pages/auth/OTPVerifyPage';
import { StudentDashboard } from '../pages/dashboard/StudentDashboard';
import { TeacherDashboard } from '../pages/dashboard/TeacherDashboard';
import { AdminDashboard } from '../pages/dashboard/AdminDashboard';
import { CoursesPage } from '../pages/courses/CoursesPage';
import { CourseDetailPage } from '../pages/courses/CourseDetailPage';
import { StudentDashboardPage } from '../pages/student/StudentDashboardPage';
import { AdminDashboardPage } from '../pages/admin/AdminDashboardPage';
import { UsersManagementPage } from '../pages/admin/UsersManagementPage';
import { CoursesManagementPage } from '../pages/admin/CoursesManagementPage';
import { PaymentCheckoutPage } from '../pages/payment/PaymentCheckoutPage';
import { PaymentSuccessPage } from '../pages/payment/PaymentSuccessPage';
import { PaymentFailedPage } from '../pages/payment/PaymentFailedPage';
import { ProtectedRoute } from './ProtectedRoute';

export const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/verify-otp" element={<OTPVerifyPage />} />
      
      {/* Course Routes */}
      <Route path="/courses" element={<CoursesPage />} />
      <Route path="/courses/:slug" element={<CourseDetailPage />} />

      {/* Payment Routes */}
      <Route path="/payment/process/:transactionId" element={<PaymentCheckoutPage />} />
      <Route path="/payment/success/:transactionId" element={<PaymentSuccessPage />} />
      <Route path="/payment/failed/:transactionId" element={<PaymentFailedPage />} />

      {/* Student Dashboard Routes */}
      <Route
        path="/student/dashboard"
        element={
          <ProtectedRoute allowedRoles={['student']}>
            <StudentDashboardPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/student"
        element={
          <ProtectedRoute allowedRoles={['student']}>
            <StudentDashboard />
          </ProtectedRoute>
        }
      />

      {/* Teacher Dashboard Routes */}
      <Route
        path="/dashboard/teacher"
        element={
          <ProtectedRoute allowedRoles={['teacher']}>
            <TeacherDashboard />
          </ProtectedRoute>
        }
      />

      {/* Admin Dashboard Routes */}
      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <AdminDashboardPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/users"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <UsersManagementPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/courses"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <CoursesManagementPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/admin"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />

      {/* Catch all */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
};