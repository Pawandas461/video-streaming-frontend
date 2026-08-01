/**
 * Episode Card
 * Individual episode display with hover interactions
 * Presentational component
 */

'use client';

import { useState } from 'react';
import { Episode } from '../types/series.types';

interface EpisodeCardProps {
    episode: Episode;
    onWatchClick?: (episode: Episode) => void;
}

export function EpisodeCard({ episode, onWatchClick }: EpisodeCardProps) {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <div
            className="relative rounded-xl overflow-hidden bg-surface-container border border-transparent cursor-pointer transition-all duration-300 hover:border-outline-variant/30 hover:bg-surface-elevated hover:shadow-2xl hover:scale-[1.02] group"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <div className="relative aspect-video bg-surface-elevated overflow-hidden">
                <img
                    src={episode.image}
                    alt={episode.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {isHovered && (
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/45 to-transparent flex items-center justify-center">
                        <button
                            onClick={() => onWatchClick?.(episode)}
                            className="bg-primary text-surface-deep px-5 py-2 rounded-lg hover:scale-105 transition-transform duration-200 flex items-center gap-2 font-label-md text-label-md"
                        >
                            <span className="material-symbols-outlined text-lg">play_arrow</span>
                            Watch Now
                        </button>
                    </div>
                )}

                <div className="absolute top-3 left-3 px-3 py-1 bg-accent-pink text-surface-deep font-label-sm text-label-sm rounded-full uppercase tracking-wider">
                    EP {episode.episodeNumber}
                </div>

                <div className="absolute bottom-3 right-3 px-3 py-1 bg-surface-deep/80 backdrop-blur-sm text-on-surface font-label-sm text-label-sm rounded-full">
                    {episode.duration}
                </div>
            </div>

            <div className="p-4">
                <h3 className="font-title-lg text-title-lg text-on-surface truncate mb-2">
                    {episode.title}
                </h3>

                <p className="font-body-md text-body-md text-on-surface-variant line-clamp-2 mb-3">
                    {episode.description}
                </p>

                <p className="font-label-sm text-label-sm text-on-surface-variant">
                    {new Date(episode.releaseDate).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                    })}
                </p>
            </div>
        </div>
    );
}
