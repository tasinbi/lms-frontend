import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation, useQuery } from '@tanstack/react-query';
import { toast } from 'sonner';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { getCategories } from '../../lib/api/categories';
import { VideoUpload } from '../upload/VideoUpload';

interface CourseFormProps {
  initialData?: any;
  onSubmit: (data: any) => Promise<any>;
  isEditing?: boolean;
}

export const CourseForm = ({ initialData, onSubmit, isEditing = false }: CourseFormProps) => {
  const navigate = useNavigate();
  const [useVideoUpload, setUseVideoUpload] = useState(false);
  
  const [formData, setFormData] = useState({
    title: initialData?.title || '',
    slug: initialData?.slug || '',
    description: initialData?.description || '',
    short_description: initialData?.short_description || '',
    course_code: initialData?.course_code || '',
    category_id: initialData?.category_id || '',
    course_type: initialData?.course_type || 'recorded',
    academic_level: initialData?.academic_level || '',
    semester: initialData?.semester || '',
    credits: initialData?.credits || 0,
    university: initialData?.university || '',
    department: initialData?.department || '',
    price: initialData?.price || 0,
    discount_price: initialData?.discount_price || 0,
    duration_weeks: initialData?.duration_weeks || 0,
    max_students: initialData?.max_students || 100,
    thumbnail: initialData?.thumbnail || '',
    learning_objectives: initialData?.learning_objectives || '',
    course_outline: initialData?.course_outline || '',
    prerequisites: initialData?.prerequisites || '',
    video_url: initialData?.video_url || '',
    duration: initialData?.duration || 0,
    live_class_schedule: initialData?.live_class_schedule || [],
  });

  const [liveClassInput, setLiveClassInput] = useState({
    day: '',
    start_time: '',
    end_time: '',
    meeting_link: '',
  });

  const { data: categoriesData } = useQuery({
    queryKey: ['categories'],
    queryFn: getCategories,
  });

  const categories = categoriesData?.data || [];

  const submitMutation = useMutation({
    mutationFn: onSubmit,
    onSuccess: () => {
      toast.success(isEditing ? 'Course updated successfully!' : 'Course created successfully!');
      navigate(-1);
    },
    onError: (error: any) => {
      console.error('Submit error:', error);
      const errorMessage = error.response?.data?.message || error.message || 'Failed to save course';
      toast.error(errorMessage);
      
      if (error.response?.data?.errors) {
        error.response.data.errors.forEach((err: any) => {
          toast.error(`${err.param}: ${err.msg}`);
        });
      }
    },
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: ['price', 'discount_price', 'category_id', 'credits', 'duration_weeks', 'max_students', 'duration'].includes(name) 
        ? Number(value) 
        : value
    }));

    if (name === 'title' && !isEditing) {
      const slug = value
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
      setFormData(prev => ({ ...prev, slug }));
    }
  };

  const addLiveClass = () => {
    if (liveClassInput.day && liveClassInput.start_time) {
      setFormData(prev => ({
        ...prev,
        live_class_schedule: [...prev.live_class_schedule, liveClassInput]
      }));
      setLiveClassInput({ day: '', start_time: '', end_time: '', meeting_link: '' });
    }
  };

  const removeLiveClass = (index: number) => {
    setFormData(prev => ({
      ...prev,
      live_class_schedule: prev.live_class_schedule.filter((_: any, i: number) => i !== index)
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Submitting form data:', formData);
    submitMutation.mutate(formData);
  };

  return (
    <form onSubmit={handleSubmit}>
      <Card className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          {isEditing ? 'Edit Course' : 'Create New Course'}
        </h2>

        <div className="space-y-6">
          {/* Basic Info */}
          <div className="border-b pb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Basic Information</h3>
            
            <div className="space-y-4">
              <Input
                label="Course Title *"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g., Medical Admission Preparation 2025"
                required
              />

              <Input
                label="Slug (URL-friendly name) *"
                name="slug"
                value={formData.slug}
                onChange={handleChange}
                placeholder="medical-admission-2025"
                required
              />

              <Input
                label="Course Code"
                name="course_code"
                value={formData.course_code}
                onChange={handleChange}
                placeholder="e.g., MED-2025-01"
              />

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Short Description *
                </label>
                <textarea
                  name="short_description"
                  value={formData.short_description}
                  onChange={handleChange}
                  rows={2}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="Brief description (1-2 lines)"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Full Description *
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={5}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="Detailed course description"
                  required
                />
              </div>
            </div>
          </div>

          {/* Category & Type */}
          <div className="border-b pb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Category & Type</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Category *
                </label>
                <select
                  name="category_id"
                  value={formData.category_id}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  required
                >
                  <option value="">Select category</option>
                  {categories.map((cat: any) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Course Type *
                </label>
                <select
                  name="course_type"
                  value={formData.course_type}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  required
                >
                  <option value="recorded">Recorded Video Course</option>
                  <option value="live">Live Class Course</option>
                  <option value="hybrid">Hybrid (Recorded + Live)</option>
                </select>
              </div>

              <Input
                label="Academic Level"
                name="academic_level"
                value={formData.academic_level}
                onChange={handleChange}
                placeholder="e.g., HSC, Undergraduate"
              />

              <Input
                label="Semester"
                name="semester"
                value={formData.semester}
                onChange={handleChange}
                placeholder="e.g., Fall 2025"
              />

              <Input
                label="University"
                name="university"
                value={formData.university}
                onChange={handleChange}
                placeholder="e.g., Dhaka University"
              />

              <Input
                label="Department"
                name="department"
                value={formData.department}
                onChange={handleChange}
                placeholder="e.g., Medical Sciences"
              />
            </div>
          </div>

          {/* Recorded Video Section */}
          {formData.course_type === 'recorded' && (
            <div className="border-b pb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Recorded Video Details</h3>
              
              {/* Toggle between URL and Upload */}
              <div className="mb-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={useVideoUpload}
                    onChange={(e) => setUseVideoUpload(e.target.checked)}
                    className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                  />
                  <span className="text-sm text-gray-700 font-medium">
                    Upload video file from computer instead of URL
                  </span>
                </label>
              </div>

              {useVideoUpload ? (
                <VideoUpload
                  onUploadComplete={(url) => setFormData(prev => ({ ...prev, video_url: url }))}
                  currentVideo={formData.video_url}
                />
              ) : (
                <Input
                  label="Video URL"
                  name="video_url"
                  type="url"
                  value={formData.video_url}
                  onChange={handleChange}
                  placeholder="https://youtube.com/watch?v=... or direct video URL"
                />
              )}
              
              <Input
                label="Duration (minutes)"
                name="duration"
                type="number"
                min="0"
                value={formData.duration}
                onChange={handleChange}
                placeholder="60"
                className="mt-4"
              />
            </div>
          )}

          {/* Live Class Section */}
          {formData.course_type === 'live' && (
            <div className="border-b pb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Live Class Schedule</h3>
              
              <div className="grid grid-cols-2 gap-4 mb-4">
                <select
                  value={liveClassInput.day}
                  onChange={(e) => setLiveClassInput({ ...liveClassInput, day: e.target.value })}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                >
                  <option value="">Select Day</option>
                  <option value="Saturday">Saturday</option>
                  <option value="Sunday">Sunday</option>
                  <option value="Monday">Monday</option>
                  <option value="Tuesday">Tuesday</option>
                  <option value="Wednesday">Wednesday</option>
                  <option value="Thursday">Thursday</option>
                  <option value="Friday">Friday</option>
                </select>
                
                <input
                  type="time"
                  value={liveClassInput.start_time}
                  onChange={(e) => setLiveClassInput({ ...liveClassInput, start_time: e.target.value })}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  placeholder="Start Time"
                />
                
                <input
                  type="time"
                  value={liveClassInput.end_time}
                  onChange={(e) => setLiveClassInput({ ...liveClassInput, end_time: e.target.value })}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  placeholder="End Time"
                />
                
                <input
                  type="url"
                  value={liveClassInput.meeting_link}
                  onChange={(e) => setLiveClassInput({ ...liveClassInput, meeting_link: e.target.value })}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  placeholder="Zoom/Google Meet Link"
                />
              </div>
              
              <Button type="button" size="sm" onClick={addLiveClass}>
                + Add Schedule
              </Button>

              {formData.live_class_schedule.length > 0 && (
                <div className="mt-4 space-y-2">
                  {formData.live_class_schedule.map((schedule: any, index: number) => (
                    <div key={index} className="flex items-center justify-between bg-gray-50 p-3 rounded">
                      <div>
                        <p className="font-medium">{schedule.day}</p>
                        <p className="text-sm text-gray-600">
                          {schedule.start_time} - {schedule.end_time}
                        </p>
                        {schedule.meeting_link && (
                          <a 
                            href={schedule.meeting_link} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="text-xs text-blue-600 hover:underline"
                          >
                            Meeting Link
                          </a>
                        )}
                      </div>
                      <Button
                        type="button"
                        size="sm"
                        variant="danger"
                        onClick={() => removeLiveClass(index)}
                      >
                        Remove
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Pricing & Capacity */}
          <div className="border-b pb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Pricing & Capacity</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Price (BDT) - Enter 0 for free"
                name="price"
                type="number"
                min="0"
                value={formData.price}
                onChange={handleChange}
                placeholder="0"
              />

              <Input
                label="Discount Price (Optional)"
                name="discount_price"
                type="number"
                min="0"
                value={formData.discount_price}
                onChange={handleChange}
                placeholder="0"
              />

              <Input
                label="Credits"
                name="credits"
                type="number"
                min="0"
                value={formData.credits}
                onChange={handleChange}
                placeholder="3"
              />

              <Input
                label="Duration (weeks)"
                name="duration_weeks"
                type="number"
                min="0"
                value={formData.duration_weeks}
                onChange={handleChange}
                placeholder="12"
              />

              <Input
                label="Max Students"
                name="max_students"
                type="number"
                min="1"
                value={formData.max_students}
                onChange={handleChange}
                placeholder="100"
              />
            </div>
          </div>

          {/* Additional Info */}
          <div className="border-b pb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Additional Information</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Learning Objectives
                </label>
                <textarea
                  name="learning_objectives"
                  value={formData.learning_objectives}
                  onChange={handleChange}
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  placeholder="What will students learn?"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Course Outline
                </label>
                <textarea
                  name="course_outline"
                  value={formData.course_outline}
                  onChange={handleChange}
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  placeholder="Course syllabus and topics covered"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Prerequisites
                </label>
                <textarea
                  name="prerequisites"
                  value={formData.prerequisites}
                  onChange={handleChange}
                  rows={2}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  placeholder="What students should know before taking this course"
                />
              </div>

              <Input
                label="Thumbnail URL"
                name="thumbnail"
                type="url"
                value={formData.thumbnail}
                onChange={handleChange}
                placeholder="https://example.com/image.jpg"
              />

              {formData.thumbnail && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Thumbnail Preview
                  </label>
                  <img
                    src={formData.thumbnail}
                    alt="Preview"
                    className="w-full max-w-md h-48 object-cover rounded-lg"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://via.placeholder.com/400x300?text=Invalid+URL';
                    }}
                  />
                </div>
              )}
            </div>
          </div>

          {/* Submit Buttons */}
          <div className="flex gap-4 pt-4">
            <Button
              type="submit"
              isLoading={submitMutation.isPending}
              className="flex-1"
            >
              {isEditing ? 'Update Course' : 'Create Course'}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate(-1)}
              className="flex-1"
            >
              Cancel
            </Button>
          </div>
        </div>
      </Card>
    </form>
  );
};