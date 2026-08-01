/**
 * Series Hero Skeleton
 * Shows while hero section is loading
 */

export function SeriesHeroSkeleton() {
    return (
        <div className="relative bg-surface min-h-[500px] md:min-h-[600px] lg:min-h-[850px] animate-pulse">
            {/* Background blur */}
            <div className="absolute inset-0 bg-gradient-to-t from-deep via-transparent to-transparent" />

            {/* Content placeholder */}
            <div className="relative z-10 p-6 md:p-8 lg:p-12 flex flex-col justify-end h-full">
                {/* Badges placeholder */}
                <div className="flex gap-2 mb-4">
                    <div className="h-6 w-16 bg-container rounded animate-pulse" />
                    <div className="h-6 w-20 bg-container rounded animate-pulse" />
                    <div className="h-6 w-24 bg-container rounded animate-pulse" />
                </div>

                {/* Title placeholder */}
                <div className="h-12 w-72 bg-container rounded mb-4 animate-pulse" />

                {/* Meta placeholder */}
                <div className="flex gap-4 mb-6">
                    <div className="h-6 w-12 bg-container rounded animate-pulse" />
                    <div className="h-6 w-20 bg-container rounded animate-pulse" />
                    <div className="h-6 w-24 bg-container rounded animate-pulse" />
                </div>

                {/* Description placeholder */}
                <div className="space-y-2 mb-6 max-w-2xl">
                    <div className="h-4 w-full bg-container rounded animate-pulse" />
                    <div className="h-4 w-full bg-container rounded animate-pulse" />
                    <div className="h-4 w-3/4 bg-container rounded animate-pulse" />
                </div>

                {/* Buttons placeholder */}
                <div className="flex gap-4">
                    <div className="h-10 w-32 bg-primary rounded animate-pulse" />
                    <div className="h-10 w-40 bg-container rounded animate-pulse" />
                </div>
            </div>
        </div>
    );
}
