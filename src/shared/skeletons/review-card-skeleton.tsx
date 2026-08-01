/**
 * Review Card Skeleton
 * Shows while reviews are loading
 */

export function ReviewCardSkeleton() {
    return (
        <div className="bg-container rounded-lg p-4 animate-pulse">
            {/* Header: Avatar + Name + Date */}
            <div className="flex items-start gap-3 mb-3">
                <div className="h-10 w-10 bg-surface rounded-full flex-shrink-0" />
                <div className="flex-1">
                    <div className="h-4 w-24 bg-surface rounded mb-1" />
                    <div className="h-3 w-16 bg-surface rounded" />
                </div>
            </div>

            {/* Rating placeholder */}
            <div className="flex gap-1 mb-3">
                {Array.from({ length: 5 }).map((_, i) => (
                    <div key={i} className="h-3 w-3 bg-surface rounded-full" />
                ))}
            </div>

            {/* Text placeholder */}
            <div className="space-y-2">
                <div className="h-4 w-full bg-surface rounded" />
                <div className="h-4 w-full bg-surface rounded" />
                <div className="h-4 w-2/3 bg-surface rounded" />
            </div>
        </div>
    );
}

export function ReviewsGridSkeleton({ count = 3 }: { count?: number }) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Array.from({ length: count }).map((_, i) => (
                <ReviewCardSkeleton key={i} />
            ))}
        </div>
    );
}
