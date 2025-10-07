import { useState } from 'react';
import { VideoPlayer } from './VideoPlayer';
import { Button } from '../ui/Button';

interface VideoPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  lesson: {
    id: number;
    title: string;
    video_url?: string;
    description?: string;
  } | null;
}

export const VideoPreviewModal = ({ isOpen, onClose, lesson }: VideoPreviewModalProps) => {
  if (!isOpen || !lesson) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-75 transition-opacity"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="relative bg-white rounded-lg shadow-xl max-w-5xl w-full">
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
            <div>
              <h3 className="text-xl font-bold text-gray-900">Preview Lesson</h3>
              <p className="text-sm text-gray-600 mt-1">{lesson.title}</p>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Video Content */}
          <div className="p-0">
            {lesson.video_url ? (
              <VideoPlayer
                videoUrl={lesson.video_url}
                title={lesson.title}
              />
            ) : (
              <div className="aspect-video bg-gray-100 flex items-center justify-center">
                <p className="text-gray-500">No video available</p>
              </div>
            )}
          </div>

          {/* Description */}
          {lesson.description && (
            <div className="px-6 py-4 border-t border-gray-200">
              <h4 className="font-semibold text-gray-900 mb-2">About this lesson</h4>
              <p className="text-gray-700 text-sm">{lesson.description}</p>
            </div>
          )}

          {/* Footer */}
          <div className="px-6 py-4 bg-gray-50 rounded-b-lg border-t border-gray-200">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-600">
                This is a free preview lesson. Enroll to access all course content.
              </p>
              <Button onClick={onClose}>Close</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};