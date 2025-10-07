import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { formatCurrency } from '../../lib/utils/format';
import type { Course } from '../../lib/api/courses';

interface CourseCardProps {
  course: any; // Using any for now due to backend format
  onClick?: () => void;
}

export const CourseCard = ({ course, onClick }: CourseCardProps) => {
  return (
    <Card 
      className="overflow-hidden cursor-pointer hover:shadow-xl transition-all"
      hover
      onClick={onClick}
    >
      {/* Thumbnail */}
      <div className="relative h-48 bg-gray-200 overflow-hidden">
        <img
          src={course.thumbnail || 'https://via.placeholder.com/400x300?text=Course'}
          alt={course.title}
          className="w-full h-full object-cover"
        />
        {course.price === 0 && (
          <div className="absolute top-3 right-3 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold">
            FREE
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Category */}
        <p className="text-xs text-primary-600 font-semibold mb-2 uppercase">
          {course.category_name || course.category || 'General'}
        </p>

        {/* Title */}
        <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2">
          {course.title}
        </h3>

        {/* Description */}
        <p className="text-sm text-gray-600 mb-4 line-clamp-2">
          {course.short_description || course.description}
        </p>

        {/* Teacher */}
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
            <span className="text-xs font-semibold text-gray-700">
              {course.teacher_name?.charAt(0) || 'T'}
            </span>
          </div>
          <p className="text-sm text-gray-600">
            {course.teacher_name || 'Instructor'}
          </p>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-200">
          <div>
            {course.price === 0 ? (
              <p className="text-2xl font-bold text-green-600">FREE</p>
            ) : (
              <p className="text-2xl font-bold text-gray-900">
                ৳{course.final_price || course.price}
              </p>
            )}
          </div>
          <Button size="sm">
            View Details
          </Button>
        </div>
      </div>
    </Card>
  );
};