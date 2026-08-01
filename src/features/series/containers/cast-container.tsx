/**
 * Cast Container
 * Handles cast data fetching
 * Container component - fetches data and passes to presentational component
 */

'use client';

import { useState, useEffect } from 'react';
import { CastMember } from '../types/series.types';
import { seriesService } from '../services/series.service';
import { CastSection } from '../components/cast-section';
import { CastGridSkeleton } from '@/shared/skeletons/cast-skeleton';

interface CastContainerProps {
    seriesId: string;
}

export function CastContainer({ seriesId }: CastContainerProps) {
    const [cast, setCast] = useState<CastMember[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    // Fetch cast
    useEffect(() => {
        const fetchCast = async () => {
            try {
                setIsLoading(true);
                const data = await seriesService.getCast(seriesId);
                setCast(data);
            } catch (err) {
                console.error('Failed to load cast:', err);
            } finally {
                setIsLoading(false);
            }
        };

        fetchCast();
    }, [seriesId]);

    if (isLoading) {
        return <CastGridSkeleton count={4} />;
    }

    return <CastSection cast={cast} />;
}
