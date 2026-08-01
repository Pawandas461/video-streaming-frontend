/**
 * Cast Member Skeleton
 * Shows while cast is loading
 */

export function CastMemberSkeleton() {
    return (
        <div className="text-center animate-pulse">
            {/* Avatar placeholder */}
            <div className="h-20 w-20 bg-surface rounded-full mx-auto mb-3" />

            {/* Name placeholder */}
            <div className="h-4 w-full bg-surface rounded mb-2" />

            {/* Role placeholder */}
            <div className="h-3 w-3/4 bg-surface rounded mx-auto" />
        </div>
    );
}

export function CastGridSkeleton({ count = 4 }: { count?: number }) {
    return (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {Array.from({ length: count }).map((_, i) => (
                <CastMemberSkeleton key={i} />
            ))}
        </div>
    );
}
