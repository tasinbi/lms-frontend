const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
const BASE_URL = API_BASE_URL.replace('/api', ''); // Remove /api to get base URL

export const getVideoUrl = (videoPath: string | null | undefined): string | null => {
  if (!videoPath) return null;
  
  // If already a full URL, return as is
  if (videoPath.startsWith('http://') || videoPath.startsWith('https://')) {
    return videoPath;
  }
  
  // If starts with /uploads, prepend base URL
  if (videoPath.startsWith('/uploads')) {
    return `${BASE_URL}${videoPath}`;
  }
  
  // Otherwise assume it's just the filename
  return `${BASE_URL}/uploads/videos/${videoPath}`;
};

// For debugging
console.log('🎥 Video Base URL:', BASE_URL);