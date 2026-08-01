/**
 * Reviews Container
 * Handles reviews data fetching and state
 * Container component - fetches data and passes to presentational component
 */

'use client';

import { useState, useEffect } from 'react';
import { Review } from '../types/series.types';
import { seriesService } from '../services/series.service';
import { ReviewsSection } from '../components/reviews-section';
import { ReviewsGridSkeleton } from '@/shared/skeletons/review-card-skeleton';

interface ReviewsContainerProps {
    seriesId: string;
}

export function ReviewsContainer({ seriesId }: ReviewsContainerProps) {
    const [reviews, setReviews] = useState<Review[]>([]);
    const [averageRating, setAverageRating] = useState<number>(0);
    const [isLoading, setIsLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(false);

    // Fetch reviews
    useEffect(() => {
        const fetchReviews = async () => {
            try {
                setIsLoading(true);

                const [reviewsResponse, ratingResponse] = await Promise.all([
                    seriesService.getReviews(seriesId, page),
                    seriesService.getAverageRating(seriesId),
                ]);

                if (page === 1) {
                    setReviews(reviewsResponse.data);
                } else {
                    setReviews(prev => [...prev, ...reviewsResponse.data]);
                }

                setHasMore(reviewsResponse.pagination.hasMore);
                setAverageRating(ratingResponse);
            } catch (err) {
                console.error('Failed to load reviews:', err);
            } finally {
                setIsLoading(false);
            }
        };

        fetchReviews();
    }, [seriesId, page]);

    const handleLoadMore = () => {
        setPage(prev => prev + 1);
    };

    if (isLoading && reviews.length === 0) {
        return <ReviewsGridSkeleton count={3} />;
    }

    return (
        <ReviewsSection
            reviews={reviews}
            averageRating={averageRating}
            pagination={{ page, limit: 6, total: reviews.length, hasMore }}
            onLoadMore={handleLoadMore}
            isLoading={isLoading}
        />
    );
}
