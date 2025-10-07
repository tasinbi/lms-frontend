import { useNavigate } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';
import { CourseForm } from '../../components/courses/CourseForm';
import { DashboardLayout } from '../../components/dashboard/DashboardLayout';
import { apiClient } from '../../lib/api/client';

export const CreateCoursePage = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const handleSubmit = async (data: any) => {
    const response = await apiClient.post('/courses', data);
    
    queryClient.invalidateQueries({ queryKey: ['courses'] });
    queryClient.invalidateQueries({ queryKey: ['my-courses'] });
    
    return response;
  };

  return (
    <DashboardLayout title="Create New Course">
      <CourseForm onSubmit={handleSubmit} />
    </DashboardLayout>
  );
};