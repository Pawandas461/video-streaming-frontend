'use client';

import { useEffect, useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/footer';
import { CustomVideoPlayer } from '@/components/CustomVideoPlayer';
import Link from 'next/link';

interface VideoAPIResponse {
    _id: string;
    title: string;
    description?: string;
    thumbnailUrl?: string;
    masterPlaylistUrl?: string;
    status: string;
    durationSec?: number;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export default function StandaloneWatchPageView({ params }: { params: { id: string } }) {
    const [video, setVideo] = useState<VideoAPIResponse | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchVideo = async () => {
            try {
                const res = await fetch(`${API_URL}/videos/${params.id}`);
                if (!res.ok) {
                    throw new Error('Video not found');
                }
                const data = await res.json();
                setVideo(data);
            } catch (err) {
                console.error(err);
                setError('Failed to load video');
            } finally {
                setLoading(false);
            }
        };

        if (params.id) {
            fetchVideo();
        }
    }, [params.id]);

    if (loading) {
        return (
            <div className="bg-background text-on-background min-h-screen flex flex-col font-body-md">
                <Navbar />
                <main className="flex-grow pt-24 pb-20 flex items-center justify-center">
                    <div className="animate-pulse flex flex-col items-center gap-4">
                        <span className="material-symbols-outlined text-4xl text-primary animate-spin">
                            sync
                        </span>
                        <p className="text-on-surface-variant font-label-lg">Loading player...</p>
                    </div>
                </main>
                <Footer />
            </div>
        );
    }

    if (error || !video) {
        return (
            <div className="bg-background text-on-background min-h-screen flex flex-col font-body-md">
                <Navbar />
                <main className="flex-grow pt-24 pb-20 flex items-center justify-center">
                    <div className="text-center">
                        <h1 className="font-headline-lg text-headline-lg text-on-surface mb-4">
                            Video Not Found
                        </h1>
                        <p className="text-on-surface-variant mb-6 max-w-xl">
                            {error || 'This video might have been deleted or is still processing.'}
                        </p>
                        <Link
                            href="/"
                            className="inline-flex items-center gap-2 bg-primary text-surface-deep font-title-lg text-title-lg px-8 py-3 rounded-lg hover:scale-105 transition-transform duration-200"
                        >
                            Back to Home
                        </Link>
                    </div>
                </main>
                <Footer />
            </div>
        );
    }

    return (
        <div className="bg-background text-on-background min-h-screen flex flex-col font-body-md">
            <Navbar />
            <main className="flex-grow pt-24 pb-20">
                <div className="max-w-container-max mx-auto px-margin-desktop flex flex-col gap-10">
                    <div className="w-full aspect-video bg-black rounded-xl overflow-hidden shadow-2xl relative border border-outline-variant/30">
                        {video.status === 'ready' && video.masterPlaylistUrl ? (
                            <CustomVideoPlayer
                                title={video.title}
                                description={video.description}
                                poster={video.thumbnailUrl}
                                masterPlaylistUrl={video.masterPlaylistUrl}
                            />
                        ) : (
                            <div className="absolute inset-0 flex flex-col items-center justify-center bg-surface-deep text-on-surface p-6 text-center">
                                <span className="material-symbols-outlined text-6xl text-primary mb-4 animate-pulse">
                                    movie_edit
                                </span>
                                <h2 className="text-title-lg font-bold mb-2">Video is Processing</h2>
                                <p className="text-on-surface-variant text-body-md max-w-md">
                                    This video is currently being transcoded to HLS for smooth playback. Please check back in a few moments.
                                </p>
                            </div>
                        )}
                    </div>

                    <section className="grid grid-cols-1 gap-8 max-w-4xl">
                        <div className="bg-surface-container/50 backdrop-blur-md rounded-xl p-6 border border-outline-variant/30">
                            <h1 className="font-headline-md text-headline-md text-on-surface mb-3">
                                {video.title}
                            </h1>
                            <div className="flex gap-4 text-label-sm font-label-sm text-on-surface-variant mb-6 pb-6 border-b border-outline-variant/20">
                                <span className="bg-primary/10 text-primary px-2 py-1 rounded">Standalone Video</span>
                                <span>Uploaded Video</span>
                                {video.durationSec && (
                                    <span>
                                        {Math.floor(video.durationSec / 60)}m {Math.floor(video.durationSec % 60)}s
                                    </span>
                                )}
                            </div>
                            {video.description && (
                                <div className="font-body-lg text-body-lg text-on-surface-variant whitespace-pre-wrap">
                                    {video.description}
                                </div>
                            )}
                        </div>
                    </section>
                </div>
            </main>
            <Footer />
        </div>
    );
}
