/**
 * Seasons Container
 * Handles season data fetching and selection
 * Container component - fetches data and passes to presentational component
 */

'use client';

import { useState, useEffect } from 'react';
import { Season } from '../types/series.types';
import { seriesService } from '../services/series.service';
import { SeasonSelector } from '../components/season-selector';

interface SeasonsContainerProps {
    seriesId: string;
    onSeasonChange?: (seasonId: string) => void;
}

export function SeasonsContainer({ seriesId, onSeasonChange }: SeasonsContainerProps) {
    const [seasons, setSeasons] = useState<Season[]>([]);
    const [selectedSeason, setSelectedSeason] = useState(1);
    const [isLoading, setIsLoading] = useState(true);

    // Fetch seasons
    useEffect(() => {
        const fetchSeasons = async () => {
            try {
                setIsLoading(true);
                const data = await seriesService.getSeasons(seriesId);
                setSeasons(data);
                setSelectedSeason(1);

                // Notify parent of first season
                if (data.length > 0) {
                    onSeasonChange?.(data[0].id);
                }
            } catch (err) {
                console.error('Failed to load seasons:', err);
            } finally {
                setIsLoading(false);
            }
        };

        fetchSeasons();
    }, [seriesId, onSeasonChange]);

    const handleSeasonChange = (seasonNumber: number) => {
        setSelectedSeason(seasonNumber);

        // Find the season ID and notify parent
        const season = seasons.find(s => s.number === seasonNumber);
        if (season) {
            onSeasonChange?.(season.id);
        }
    };

    if (isLoading) {
        return <div className="h-20 bg-container rounded animate-pulse" />;
    }

    return (
        <SeasonSelector
            seasons={seasons}
            selectedSeason={selectedSeason}
            onSeasonChange={handleSeasonChange}
        />
    );
}
