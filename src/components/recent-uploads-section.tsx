'use client';
import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';

const API_URL = process.env.NEXT_PUBLIC_API_URL;

interface VideoAPIResponse {
    _id: string;
    title: string;
    description?: string;
    thumbnailUrl?: string;
    durationSec?: number;
}

function UploadCardItem({ video }: { video: VideoAPIResponse }) {
    const [isHovered, setIsHovered] = useState(false);
    const cardRef = useRef<HTMLDivElement>(null);
    const timeoutRef = useRef<NodeJS.Timeout | null>(null);
    const router = useRouter();

    const handleMouseEnter = () => {
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
        timeoutRef.current = setTimeout(() => {
            setIsHovered(true);
        }, 150);
    };

    const handleMouseLeave = () => {
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
        setIsHovered(false);
    };

    useEffect(() => {
        const handleScroll = () => setIsHovered(false);
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleWatchClick = (e: React.MouseEvent) => {
        e.stopPropagation();
        router.push(`/series/${video._id}`);
    };

    const durationStr = video.durationSec 
        ? `${Math.floor(video.durationSec / 60)}m ${Math.floor(video.durationSec % 60)}s`
        : 'Standalone Video';

    return (
        <div
            ref={cardRef}
            className="min-w-[200px] w-[200px] flex-shrink-0 relative h-[300px] isolate cursor-pointer"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            onClick={handleWatchClick}
        >
            <div
                className={`absolute left-0 top-0 w-full rounded-xl bg-surface-container border border-transparent overflow-hidden transform-gpu will-change-transform transition-all duration-300 ease-out shadow-lg
                    ${isHovered
                        ? 'z-50 border-outline-variant/30 backdrop-blur-md shadow-2xl scale-[1.12] translate-y-6'
                        : 'z-10 pointer-events-none scale-100 translate-y-0'
                    }
                `}
                style={{
                    transformOrigin: 'top center',
                }}
            >
                <div
                    className={`relative w-full overflow-hidden bg-surface-elevated rounded-t-[inherit] transition-all duration-300 ${
                        isHovered ? 'aspect-video' : 'aspect-[2/3]'
                    }`}
                >
                    {video.thumbnailUrl ? (
                        <img
                            alt={`${video.title} Poster`}
                            className="w-full h-full object-cover"
                            src={video.thumbnailUrl}
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center bg-surface-container-high text-outline-variant">
                            <span className="material-symbols-outlined text-4xl">movie</span>
                        </div>
                    )}

                    <div className="absolute top-2 left-2 z-10">
                        <span className="bg-primary text-surface-deep font-label-sm text-[10px] px-2 py-0.5 rounded-full uppercase font-bold shadow-sm">
                            Uploaded
                        </span>
                    </div>
                </div>
                
                <div className="p-3 bg-gradient-to-b from-surface-container/90 to-surface-container rounded-b-[inherit]">
                    <h3
                        className={`font-title-lg text-on-surface leading-tight font-bold truncate ${
                            isHovered
                                ? 'text-[14px] text-primary mb-0.5'
                                : 'text-[15px]'
                        }`}
                    >
                        {video.title}
                    </h3>

                    <p className="text-[11px] text-on-surface-variant truncate">
                        {durationStr}
                    </p>

                    <div
                        className={`grid transition-all duration-300 ease-in-out ${
                            isHovered
                                ? 'grid-rows-[1fr] opacity-100 mt-2 pt-1.5 border-t border-outline-variant/20'
                                : 'grid-rows-[0fr] opacity-0'
                        }`}
                    >
                        <div className="overflow-hidden">
                            <div className="flex items-center gap-2 text-[10px] mb-2">
                                <span className="text-primary font-bold">
                                    ★ New
                                </span>
                                <span className="border border-outline-variant px-1 rounded text-on-surface-variant text-[9px]">
                                    HD
                                </span>
                            </div>

                            {video.description && (
                                <p className="text-[10px] text-on-surface-variant line-clamp-3 mb-3 leading-normal">
                                    {video.description}
                                </p>
                            )}

                            <div className="flex gap-1.5 mt-2">
                                <button 
                                    onClick={handleWatchClick}
                                    className="bg-primary text-surface-deep px-2 py-1.5 rounded-md flex-1 flex justify-center items-center gap-0.5 font-bold text-[11px] hover:bg-primary-fixed-dim transition-colors cursor-pointer"
                                >
                                    <span className="material-symbols-outlined text-[14px]">
                                        play_arrow
                                    </span>
                                    Watch Now
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Ghost Invisible Card Anchor */}
            <div className="w-full h-full opacity-0 pointer-events-none" />
        </div>
    );
}

export function RecentUploadsSection() {
    const [videos, setVideos] = useState<VideoAPIResponse[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchVideos = async () => {
            try {
                const res = await fetch(`${API_URL}/videos`);
                if (res.ok) {
                    const data = await res.json();
                    setVideos(data);
                }
            } catch (err) {
                console.error("Failed to fetch videos", err);
            } finally {
                setLoading(false);
            }
        };
        fetchVideos();
    }, []);

    if (loading || videos.length === 0) {
        return null; // hide section if no uploads yet or loading
    }

    return (
        <section className="relative px-4">
            <div className="flex items-center justify-between mb-6">
                <h2 className="font-headline-md text-headline-md text-primary flex items-center gap-2">
                    <span className="material-symbols-outlined">cloud_upload</span>
                    Recent Uploads
                </h2>
            </div>

            <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-20 pt-6 pl-10" style={{ overflowY: 'visible' }}>
                {videos.map((video) => (
                    <UploadCardItem
                        key={video._id}
                        video={video}
                    />
                ))}
            </div>
        </section>
    );
}
