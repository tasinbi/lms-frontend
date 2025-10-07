import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import { VideoPlayer } from '../../components/video/VideoPlayer';
import { VideoPreviewModal } from '../../components/video/VideoPreviewModal';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Spinner } from '../../components/ui/Spinner';
import { apiClient } from '../../lib/api/client';

export const CourseDetailPage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [selectedLesson, setSelectedLesson] = useState<any>(null);
  const [previewLesson, setPreviewLesson] = useState<any>(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [expandedSections, setExpandedSections] = useState<string[]>([]);

  const { data, isLoading, refetch } = useQuery({
    queryKey: ['course-content', slug],
    queryFn: () => apiClient.get(`/enrollment/course/${slug}`),
  });

  const lessonQuery = useQuery({
    queryKey: ['lesson', selectedLesson?.id],
    queryFn: () => apiClient.get(`/enrollment/lesson/${selectedLesson.id}`),
    enabled: !!selectedLesson,
  });

  const enrollMutation = useMutation({
    mutationFn: (courseId: number) => apiClient.post('/enrollment/initiate', { courseId }),
    onSuccess: (response) => {
      if (response.data.isFree) {
        toast.success('কোর্সে সফলভাবে ভর্তি হয়েছেন!');
        refetch();
      } else {
        toast.success('পেমেন্ট পেজে নিয়ে যাওয়া হচ্ছে...');
        navigate(`/payment/process/${response.data.transactionId}`);
      }
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'ভর্তি হতে সমস্যা হয়েছে');
    },
  });

  const course = data?.data?.course;
  const modules = data?.data?.modules || [];
  const isEnrolled = data?.data?.isEnrolled;
  const currentLesson = lessonQuery.data?.data;

  const toggleSection = (section: string) => {
    setExpandedSections(prev =>
      prev.includes(section) ? prev.filter(s => s !== section) : [...prev, section]
    );
  };

  const handleLessonClick = (lesson: any) => {
    if (lesson.isLocked) {
      toast.error('এই লেসনটি দেখতে কোর্সে ভর্তি হন');
    } else if (lesson.is_free && !isEnrolled) {
      setPreviewLesson(lesson);
      setIsPreviewOpen(true);
    } else {
      setSelectedLesson(lesson);
    }
  };

  const handleEnroll = () => {
    if (!course) return;
    enrollMutation.mutate(course.id);
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-white">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!course) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <Card className="text-center p-8">
          <h2 className="text-2xl font-bold mb-4">কোর্সটি পাওয়া যায়নি</h2>
          <Button onClick={() => navigate('/courses')}>কোর্স দেখুন</Button>
        </Card>
      </div>
    );
  }

  const totalLessons = modules.reduce((acc: number, m: any) => acc + m.lessons.length, 0);

  return (
    <>
      <div className="min-h-screen bg-white">
        {/* Hero Banner */}
        <div className="bg-gradient-to-r from-red-500 to-orange-500">
          <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="text-white">
                <h1 className="text-2xl md:text-4xl font-bold mb-4">{course.title}</h1>
                <p className="text-base md:text-lg mb-6">{course.short_description}</p>

                {course.teacher_name && (
                  <div className="mb-6">
                    <h3 className="text-sm font-semibold mb-3">কোর্স ইন্সট্রাক্টর</h3>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <div>
                        <p className="font-semibold">{course.teacher_name}</p>
                        <p className="text-sm text-white/80">Instructor</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="hidden lg:block">
                <div className="bg-white rounded-lg p-2 shadow-2xl">
                  {course.thumbnail ? (
                    <img src={course.thumbnail} alt={course.title} className="w-full rounded-lg" />
                  ) : (
                    <div className="aspect-video bg-gray-100 rounded-lg"></div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column */}
            <div className="lg:col-span-2 space-y-4">
              {/* Why Take Course */}
              <div className="bg-white border border-gray-200 rounded-lg">
                <button
                  onClick={() => toggleSection('why')}
                  className="w-full flex items-center justify-between p-4 bg-gray-50"
                >
                  <h2 className="text-lg font-bold text-gray-900">কোর্স কেন করবেন?</h2>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {expandedSections.includes('why') && (
                  <div className="p-4 border-t">
                    <p className="text-gray-700">{course.description}</p>
                  </div>
                )}
              </div>

              {/* Curriculum */}
              <div className="bg-white border border-gray-200 rounded-lg">
                <button
                  onClick={() => toggleSection('curriculum')}
                  className="w-full flex items-center justify-between p-4 bg-gray-50"
                >
                  <h2 className="text-lg font-bold text-gray-900">কোর্স সম্পর্কে বিস্তারিত</h2>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {expandedSections.includes('curriculum') && (
                  <div className="border-t">
                    {modules.map((module: any, idx: number) => (
                      <div key={module.id} className="border-b last:border-b-0">
                        <div className="p-4 bg-gray-50">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-red-100 text-red-600 rounded-full flex items-center justify-center font-bold text-sm">
                              {idx + 1}
                            </div>
                            <h3 className="font-semibold">{module.title}</h3>
                          </div>
                        </div>
                        <div>
                          {module.lessons.map((lesson: any, lessonIdx: number) => (
                            <button
                              key={lesson.id}
                              onClick={() => handleLessonClick(lesson)}
                              disabled={lesson.isLocked}
                              className="w-full text-left px-4 py-3 hover:bg-gray-50 flex items-center justify-between"
                            >
                              <div className="flex items-center gap-3 flex-1">
                                <svg className="w-5 h-5 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                                </svg>
                                <span className="text-sm">{lessonIdx + 1}. {lesson.title}</span>
                              </div>
                              {lesson.is_free && (
                                <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-semibold rounded">
                                  ফ্রি
                                </span>
                              )}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {currentLesson?.video_url && (
                <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
                  <div className="p-4 bg-gray-50 border-b">
                    <h2 className="text-lg font-bold">শিক্ষার্থীদের জন্য বার্তা</h2>
                  </div>
                  <VideoPlayer videoUrl={currentLesson.video_url} title={currentLesson.title} />
                </div>
              )}
            </div>

            {/* Right Column */}
            <div className="lg:col-span-1">
              <div className="sticky top-4 hidden lg:block">
                <div className="bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden">
                  {course.thumbnail && (
                    <img src={course.thumbnail} alt={course.title} className="w-full h-48 object-cover" />
                  )}

                  <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-baseline gap-2">
                        {course.discount_price > 0 ? (
                          <>
                            <span className="text-3xl font-bold">৳{course.discount_price}</span>
                            <span className="text-lg line-through text-gray-500">৳{course.price}</span>
                          </>
                        ) : (
                          <span className="text-3xl font-bold">
                            {course.price === 0 ? 'বিনামূল্যে' : `৳${course.price}`}
                          </span>
                        )}
                      </div>
                    </div>

                    {!isEnrolled ? (
                      <Button
                        onClick={handleEnroll}
                        isLoading={enrollMutation.isPending}
                        className="w-full mb-4 bg-red-600 hover:bg-red-700"
                        size="lg"
                      >
                        এখনই ভর্তি হন
                      </Button>
                    ) : (
                      <div className="w-full p-3 bg-green-600 text-white text-center rounded-lg font-semibold mb-4">
                        ভর্তি সম্পন্ন হয়েছে
                      </div>
                    )}

                    <div className="mb-4 pb-4 border-b">
                      <h3 className="font-bold mb-3">এই কোর্সে যা থাকছে -</h3>
                      <div className="space-y-3">
                        <div className="flex items-center gap-3 text-sm">
                          <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                          </svg>
                          <span>{totalLessons}টি ভিডিও লেসন</span>
                        </div>
                        <div className="flex items-center gap-3 text-sm">
                          <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <span>আজীবন এক্সেস</span>
                        </div>
                      </div>
                    </div>

                    <div className="text-center">
                      <p className="text-sm text-gray-600 mb-2">কোনো সমস্যা হলে</p>
                      <a href="tel:+8801234567890" className="text-red-600 font-semibold text-sm">
                        কল করুন
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <VideoPreviewModal
        isOpen={isPreviewOpen}
        onClose={() => {
          setIsPreviewOpen(false);
          setPreviewLesson(null);
        }}
        lesson={previewLesson}
      />
    </>
  );
};