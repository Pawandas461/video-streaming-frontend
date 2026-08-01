/**
 * Episode Card Skeleton
 * Shows while episode grid is loading
 */

export function EpisodeCardSkeleton() {
    return (
        <div className="bg-container rounded-lg overflow-hidden animate-pulse">
            {/* Image placeholder */}
            <div className="aspect-video bg-surface" />

            {/* Content placeholder */}
            <div className="p-3">
                {/* Episode number */}
                <div className="h-3 w-12 bg-surface rounded mb-2" />

                {/* Title */}
                <div className="h-4 w-3/4 bg-surface rounded mb-3" />

                {/* Duration */}
                <div className="h-3 w-16 bg-surface rounded" />
            </div>
        </div>
    );
}

export function EpisodeGridSkeleton({ count = 8 }: { count?: number }) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {Array.from({ length: count }).map((_, i) => (
                <EpisodeCardSkeleton key={i} />
            ))}
        </div>
    );
}
