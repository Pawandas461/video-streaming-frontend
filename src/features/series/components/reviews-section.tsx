/**
 * Reviews Section
 * Displays series reviews and ratings
 * Presentational component
 */

'use client';

import { Review, PaginatedResponse } from '../types/series.types';

interface ReviewCardProps {
    review: Review;
}

function ReviewCard({ review }: ReviewCardProps) {
    return (
        <div className="bg-surface-container rounded-xl border border-outline-variant/20 p-5 transition-colors duration-200 hover:bg-surface-elevated">
            <div className="flex items-start gap-3 mb-3">
                <img
                    src={review.authorImage}
                    alt={review.author}
                    className="w-10 h-10 rounded-full object-cover flex-shrink-0 border border-outline-variant/30"
                />

                <div className="flex-1 min-w-0">
                    <p className="font-title-lg text-title-lg text-on-surface">{review.author}</p>
                    <p className="font-label-sm text-label-sm text-on-surface-variant">
                        {new Date(review.createdAt).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric',
                        })}
                    </p>
                </div>
            </div>

            <div className="flex gap-1 mb-3">
                {Array.from({ length: 5 }).map((_, i) => (
                    <span
                        key={i}
                        className={`text-lg ${i < review.rating ? 'text-accent-pink' : 'text-outline-variant'
                            }`}
                    >
                        ★
                    </span>
                ))}
            </div>

            <p className="font-body-md text-body-md text-on-surface-variant mb-3 line-clamp-3">{review.text}</p>

            <p className="font-label-sm text-label-sm text-on-surface-variant">👍 {review.helpful} found this helpful</p>
        </div>
    );
}

interface ReviewsSectionProps {
    reviews: Review[];
    pagination?: PaginatedResponse<Review>['pagination'];
    averageRating?: number;
    onLoadMore?: () => void;
    isLoading?: boolean;
}

export function ReviewsSection({
    reviews,
    pagination,
    averageRating,
    onLoadMore,
    isLoading,
}: ReviewsSectionProps) {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                    <h2 className="font-headline-md text-headline-md text-primary">Reviews</h2>
                    {averageRating !== undefined && (
                        <div className="flex items-center gap-2">
                            <div className="flex gap-1">
                                {Array.from({ length: 5 }).map((_, i) => (
                                    <span
                                        key={i}
                                        className={`text-lg ${i < Math.round(averageRating)
                                                ? 'text-accent-pink'
                                                : 'text-outline-variant'
                                            }`}
                                    >
                                        ★
                                    </span>
                                ))}
                            </div>
                            <span className="font-body-md text-body-md text-on-surface-variant">
                                {averageRating.toFixed(1)}/5
                            </span>
                        </div>
                    )}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {reviews.map(review => (
                    <ReviewCard key={review.id} review={review} />
                ))}
            </div>

            {reviews.length === 0 && !isLoading && (
                <div className="text-center py-12">
                    <p className="font-body-md text-body-md text-on-surface-variant">No reviews yet</p>
                </div>
            )}

            {pagination?.hasMore && (
                <div className="flex justify-center pt-6">
                    <button
                        onClick={onLoadMore}
                        disabled={isLoading}
                        className="border border-outline-variant text-primary font-title-lg text-title-lg px-8 py-3 rounded-lg hover:bg-surface-elevated transition-colors duration-200 flex items-center gap-2 bg-surface-deep/50 backdrop-blur-sm disabled:opacity-50"
                    >
                        {isLoading ? 'Loading...' : 'Load More Reviews'}
                    </button>
                </div>
            )}
        </div>
    );
}
