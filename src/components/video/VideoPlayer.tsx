import { useRef, useEffect } from 'react';
import { getVideoUrl } from '../../lib/utils/videoUrl';

interface VideoPlayerProps {
  videoUrl: string;
  title?: string;
  onProgress?: (progress: number) => void;
  startTime?: number;
}

export const VideoPlayer = ({ videoUrl, title, onProgress, startTime = 0 }: VideoPlayerProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const fullVideoUrl = getVideoUrl(videoUrl);

  useEffect(() => {
    if (videoRef.current && startTime > 0) {
      videoRef.current.currentTime = startTime;
    }
  }, [startTime]);

  const handleTimeUpdate = () => {
    if (videoRef.current && onProgress) {
      const progress = (videoRef.current.currentTime / videoRef.current.duration) * 100;
      onProgress(progress);
    }
  };

  console.log('🎥 Original video URL:', videoUrl);
  console.log('🎥 Full video URL:', fullVideoUrl);

  if (!fullVideoUrl) {
    return (
      <div className="aspect-video bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <svg className="w-16 h-16 text-gray-400 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-gray-500">No video available</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative aspect-video bg-black rounded-lg overflow-hidden">
      <video
        ref={videoRef}
        className="w-full h-full"
        controls
        controlsList="nodownload"
        onTimeUpdate={handleTimeUpdate}
        onError={(e) => {
          console.error('❌ Video error:', e);
          console.error('❌ Failed URL:', fullVideoUrl);
        }}
        onLoadedData={() => {
          console.log('✅ Video loaded successfully:', fullVideoUrl);
        }}
      >
        <source src={fullVideoUrl} type="video/mp4" />
        <source src={fullVideoUrl} type="video/webm" />
        <source src={fullVideoUrl} type="video/ogg" />
        Your browser does not support the video tag.
      </video>
      
      {title && (
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
          <h3 className="text-white font-semibold">{title}</h3>
        </div>
      )}
    </div>
  );
};