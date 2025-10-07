import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { DashboardLayout } from '../../components/dashboard/DashboardLayout';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Spinner } from '../../components/ui/Spinner';
import { apiClient } from '../../lib/api/client';

export const MyCoursesPage = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ['my-courses'],
    queryFn: () => apiClient.get('/courses/teacher/my-courses'),
  });

  const deleteMutation = useMutation({
    mutationFn: (courseId: string) => apiClient.delete(`/courses/${courseId}`),
    onSuccess: () => {
      toast.success('Course deleted successfully');
      queryClient.invalidateQueries({ queryKey: ['my-courses'] });
    },
    onError: () => {
      toast.error('Failed to delete course');
    },
  });

  const courses = data?.data?.courses || [];

  if (isLoading) {
    return (
      <DashboardLayout title="My Courses">
        <div className="flex justify-center items-center h-64">
          <Spinner size="lg" />
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout title="My Courses">
      <div className="mb-6">
        <Button onClick={() => navigate('/teacher/courses/create')}>
          + Create New Course
        </Button>
      </div>

      {courses.length === 0 ? (
        <Card className="text-center py-12">
          <p className="text-xl text-gray-600 mb-4">No courses yet</p>
          <Button onClick={() => navigate('/teacher/courses/create')}>
            Create Your First Course
          </Button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course: any) => (
            <Card key={course.id} className="overflow-hidden">
              <img
                src={course.thumbnail || 'https://via.placeholder.com/400x300'}
                alt={course.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <p className="text-xs text-primary-600 font-semibold mb-2">
                  {course.category_name || 'Uncategorized'}
                </p>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {course.title}
                </h3>
                <div className="flex items-center justify-between mb-4">
                  <p className="text-xl font-bold text-gray-900">
                    {course.price === 0 ? 'FREE' : `৳${course.price}`}
                  </p>
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    course.status === 'published' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {course.status}
                  </span>
                </div>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => navigate(`/courses/${course.slug}`)}
                    className="flex-1"
                  >
                    View
                  </Button>
                  <Button
                    size="sm"
                    variant="danger"
                    onClick={() => {
                      if (window.confirm('Delete this course?')) {
                        deleteMutation.mutate(course.id);
                      }
                    }}
                    className="flex-1"
                  >
                    Delete
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
};