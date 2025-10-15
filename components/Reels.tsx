import React, { useRef, useEffect } from 'react';
import { Translation, Profile, Project } from '../types';
import { PlayCircleIcon } from './Icons';

interface ReelsProps {
  t: Translation;
  content: (Profile | Project)[];
  onViewProfile: (profile: Profile) => void;
  onViewProject: (project: Project) => void;
}

const ReelCard: React.FC<{
    item: Profile | Project;
    t: Translation;
    onView: () => void;
}> = ({ item, t, onView }) => {
    const videoRef = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    videoRef.current?.play();
                } else {
                    videoRef.current?.pause();
                }
            },
            { threshold: 0.5 } // Play when 50% of the video is visible
        );

        if (videoRef.current) {
            observer.observe(videoRef.current);
        }

        return () => {
            if (videoRef.current) {
                observer.unobserve(videoRef.current);
            }
        };
    }, []);
    
    const isProfile = 'skills' in item;
    const title = isProfile ? item.name : item.title;
    const subtitle = isProfile ? item.title : `${t.postedBy} ${item.clientName}`;
    const buttonLabel = isProfile ? t.viewProfile : t.viewProject;

    return (
        <div className="w-full max-w-sm h-[75vh] bg-dark rounded-2xl shadow-xl snap-center relative overflow-hidden">
            <video
                ref={videoRef}
                src={item.videoUrl}
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />
            <div className="absolute bottom-0 left-0 p-6 text-white w-full">
                <h3 className="text-2xl font-bold">{title}</h3>
                <p className="text-secondary font-semibold">{subtitle}</p>
                <button 
                    onClick={onView}
                    className="mt-4 w-full flex items-center justify-center bg-white/20 backdrop-blur-sm text-white font-bold py-3 px-4 rounded-lg hover:bg-white/30 transition-colors duration-200"
                >
                    <PlayCircleIcon className="w-6 h-6 mr-2" />
                    {buttonLabel}
                </button>
            </div>
        </div>
    );
}

export const Reels: React.FC<ReelsProps> = ({ t, content, onViewProfile, onViewProject }) => {
  return (
    <div className="animate-fade-in">
        <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-dark dark:text-dark-text">{t.reels}</h2>
            <p className="text-gray-500 dark:text-dark-subtle mt-1">A quick look at our latest projects and professionals.</p>
        </div>
        <div className="flex justify-center">
            <div className="w-full max-w-sm h-[75vh] overflow-y-auto snap-y snap-mandatory rounded-2xl scrollbar-hide">
                {content.map((item) => (
                    <ReelCard 
                        key={`${'skills' in item ? 'profile' : 'project'}-${item.id}`}
                        item={item}
                        t={t}
                        onView={() => 'skills' in item ? onViewProfile(item) : onViewProject(item)}
                    />
                ))}
            </div>
        </div>
    </div>
  );
};
