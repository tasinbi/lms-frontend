import { useNavigate } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';
import { CourseForm } from '../../components/courses/CourseForm';
import { DashboardLayout } from '../../components/dashboard/DashboardLayout';
import { apiClient } from '../../lib/api/client';

export const CreateCourseAdminPage = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const handleSubmit = async (data: any) => {
    const response = await apiClient.post('/courses', data);
    
    queryClient.invalidateQueries({ queryKey: ['courses'] });
    queryClient.invalidateQueries({ queryKey: ['admin-courses'] });
    
    return response;
  };

  return (
    <DashboardLayout title="Create New Course (Admin)">
      <CourseForm onSubmit={handleSubmit} />
    </DashboardLayout>
  );
};