/**
 * Episode Grid
 * Displays list of episodes with optional pagination
 * Presentational component
 */

'use client';

import { Episode, PaginatedResponse } from '../types/series.types';
import { EpisodeCard } from './episode-card';

interface EpisodeGridProps {
    episodes: Episode[];
    pagination?: PaginatedResponse<Episode>['pagination'];
    onWatchClick?: (episode: Episode) => void;
    onLoadMore?: () => void;
    isLoading?: boolean;
}

export function EpisodeGrid({
    episodes,
    pagination,
    onWatchClick,
    onLoadMore,
    isLoading,
}: EpisodeGridProps) {
    return (
        <div className="space-y-6">
            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {episodes.map(episode => (
                    <EpisodeCard
                        key={episode.id}
                        episode={episode}
                        onWatchClick={onWatchClick}
                    />
                ))}
            </div>

            {/* No episodes message */}
            {episodes.length === 0 && !isLoading && (
                <div className="text-center py-12">
                    <p className="font-body-md text-body-md text-on-surface-variant">No episodes available</p>
                </div>
            )}

            {/* Load more button */}
            {pagination?.hasMore && (
                <div className="flex justify-center pt-6">
                    <button
                        onClick={onLoadMore}
                        disabled={isLoading}
                        className="border border-outline-variant text-primary font-title-lg text-title-lg px-8 py-3 rounded-lg hover:bg-surface-elevated transition-colors duration-200 flex items-center gap-2 bg-surface-deep/50 backdrop-blur-sm disabled:opacity-50"
                    >
                        {isLoading ? 'Loading...' : 'Load More Episodes'}
                    </button>
                </div>
            )}
        </div>
    );
}
