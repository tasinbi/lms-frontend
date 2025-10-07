import { useQuery } from '@tanstack/react-query';
import { DashboardLayout } from '../../components/dashboard/DashboardLayout';
import { StatCard } from '../../components/dashboard/StatCard';
import { Card } from '../../components/ui/Card';
import { Spinner } from '../../components/ui/Spinner';
import { Button } from '../../components/ui/Button';
import { getTeacherDashboard } from '../../lib/api/dashboard';

export const TeacherDashboard = () => {
  const { data, isLoading } = useQuery({
    queryKey: ['teacher-dashboard'],
    queryFn: getTeacherDashboard,
  });

  if (isLoading) {
    return (
      <DashboardLayout title="Teacher Dashboard">
        <div className="flex justify-center items-center h-64">
          <Spinner size="lg" />
        </div>
      </DashboardLayout>
    );
  }

  const dashboardData = data?.data;

  return (
    <DashboardLayout title="Teacher Dashboard">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Total Courses"
          value={dashboardData?.totalCourses || 0}
          color="blue"
          icon={
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          }
        />
        <StatCard
          title="Total Students"
          value={dashboardData?.totalStudents || 0}
          color="green"
          icon={
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          }
        />
        <StatCard
          title="Total Revenue"
          value={`৳${(dashboardData?.totalRevenue || 0).toLocaleString()}`}
          color="purple"
          icon={
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
        />
        <StatCard
          title="Active Courses"
          value={dashboardData?.activeCourses || 0}
          color="orange"
          icon={
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
        />
      </div>

      {/* Quick Actions */}
     <Card className="mb-8">
  <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
  <div className="flex gap-4">
    <Button onClick={() => navigate('/teacher/courses/create')}>Create New Course</Button>
    <Button variant="outline" onClick={() => navigate('/teacher/courses')}>View All Courses</Button>
  </div>
</Card>

      {/* Top Performing Courses */}
      <Card className="mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Top Performing Courses</h2>
        {dashboardData?.topCourses && dashboardData.topCourses.length > 0 ? (
          <div className="space-y-4">
            {dashboardData.topCourses.map((course: any, index: number) => (
              <div key={course.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center font-bold">
                    {index + 1}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{course.title}</h3>
                    <p className="text-sm text-gray-600">{course.students} students enrolled</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900">৳{course.revenue?.toLocaleString()}</p>
                  <p className="text-sm text-gray-600">Revenue</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-600 text-center py-8">No courses created yet.</p>
        )}
      </Card>

      {/* Recent Enrollments */}
      <Card>
        <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Enrollments</h2>
        {dashboardData?.recentEnrollments && dashboardData.recentEnrollments.length > 0 ? (
          <div className="space-y-3">
            {dashboardData.recentEnrollments.map((enrollment: any) => (
              <div key={enrollment.id} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                <div>
                  <p className="font-medium text-gray-900">{enrollment.studentName}</p>
                  <p className="text-sm text-gray-600">{enrollment.courseName}</p>
                </div>
                <p className="text-sm text-gray-600">{new Date(enrollment.enrolledAt).toLocaleDateString()}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-600 text-center py-8">No recent enrollments.</p>
        )}
      </Card>
    </DashboardLayout>
  );
};