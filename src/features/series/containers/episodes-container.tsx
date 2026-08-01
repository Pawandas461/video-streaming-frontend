/**
 * Episodes Container
 * Handles data fetching and state management for episodes
 * Container component - fetches data and passes to presentational component
 */

'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Episode } from '../types/series.types';
import { seriesService } from '../services/series.service';
import { EpisodeGrid } from '../components/episode-grid';
import { EpisodeGridSkeleton } from '@/shared/skeletons/episode-card-skeleton';

interface EpisodesContainerProps {
    seasonId: string;
    seriesSlug: string;
}

export function EpisodesContainer({ seasonId, seriesSlug }: EpisodesContainerProps) {
    const router = useRouter();
    const [episodes, setEpisodes] = useState<Episode[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(false);

    // Fetch episodes
    useEffect(() => {
        const fetchEpisodes = async () => {
            try {
                setIsLoading(true);
                setError(null);

                const response = await seriesService.getEpisodes(seasonId, page);

                if (page === 1) {
                    setEpisodes(response.data);
                } else {
                    setEpisodes(prev => [...prev, ...response.data]);
                }

                setHasMore(response.pagination.hasMore);
            } catch (err) {
                setError('Failed to load episodes');
                console.error(err);
            } finally {
                setIsLoading(false);
            }
        };

        fetchEpisodes();
    }, [seasonId, page]);

    const handleLoadMore = () => {
        setPage(prev => prev + 1);
    };

    const handleWatchClick = (episode: Episode) => {
        router.push(`/watch/${seriesSlug}/s/${episode.seasonNumber}/e/${episode.episodeNumber}`);
    };

    if (error) {
        return (
            <div className="text-center py-12">
                <p className="text-accent">{error}</p>
            </div>
        );
    }

    if (isLoading && episodes.length === 0) {
        return <EpisodeGridSkeleton count={8} />;
    }

    return (
        <EpisodeGrid
            episodes={episodes}
            pagination={{ page, limit: 8, total: episodes.length, hasMore }}
            onWatchClick={handleWatchClick}
            onLoadMore={handleLoadMore}
            isLoading={isLoading}
        />
    );
}
