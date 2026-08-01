'use client';
import { useState, useEffect, useRef } from 'react';

interface AnimeCard {
    id: number;
    title: string;
    genre: string;
    year: string;
    rating: number;
    episodes: string;
    description: string;
    image: string;
    isNew?: boolean;
}

const trendingAnime: AnimeCard[] = [
    {
        id: 1,
        title: 'Shadow Strike',
        genre: 'Action',
        year: '2024',
        rating: 4.9,
        episodes: '24 Ep',
        description: 'An elite covert operative must navigate a treacherous cyberpunk underworld to dismantle a rogue AI organization before it triggers global collapse.',
        image: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=500&q=80',
    },
    {
        id: 2,
        title: 'Mecha Genesis',
        genre: 'Sci-Fi',
        year: '2024',
        rating: 4.8,
        episodes: '12 Ep',
        description: 'In the year 2142, young pilots are chosen to command colossal bio-mechanical sentinels to defend the last human megacity from alien incursions.',
        image: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=500&q=80',
        isNew: true,
    },
    {
        id: 3,
        title: 'Whispers in the Rain',
        genre: 'Drama',
        year: '2023',
        rating: 4.6,
        episodes: 'Movie',
        description: 'Two strangers cross paths during a torrential downpour in Neo-Tokyo, sparking an unexpected connection that changes their lives forever.',
        image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=500&q=80',
    },
];

function AnimeCardItem({ anime }: { anime: AnimeCard }) {
    const [isHovered, setIsHovered] = useState(false);
    const cardRef = useRef<HTMLDivElement>(null);
    const timeoutRef = useRef<NodeJS.Timeout | null>(null);

    const handleMouseEnter = () => {
        if (timeoutRef.current) clearTimeout(timeoutRef.current);

        

        timeoutRef.current = setTimeout(() => {
            setIsHovered(true);
        }, 150);
    };

    const handleMouseLeave = () => {
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
        setIsHovered(false);
    };

    useEffect(() => {
        const handleScroll = () => setIsHovered(false);

        window.addEventListener('scroll', handleScroll, { passive: true });

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div
            ref={cardRef}
            className="min-w-[200px] w-[200px] flex-shrink-0 relative h-[300px] isolate cursor-pointer"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >

            
            <div
                className={`absolute left-0 top-0 w-full rounded-xl bg-surface-container border border-transparent overflow-hidden transform-gpu will-change-transform transition-all duration-300 ease-out shadow-lg
                    ${isHovered
                        ? 'z-50 border-outline-variant/30 backdrop-blur-md shadow-2xl scale-[1.12] translate-y-6'
                        : 'z-10 pointer-events-none scale-100 translate-y-0'
                    }
                `}
                style={{
                    transformOrigin: 'top center',
                }}
            >
                <div
                    className={`relative w-full overflow-hidden bg-surface-elevated rounded-t-[inherit] transition-all duration-300 ${
                        isHovered ? 'aspect-video' : 'aspect-[2/3]'
                    }`}
                >
                    <img
                        alt={`${anime.title} Poster`}
                        className="w-full h-full object-cover"
                        src={anime.image}
                    />

                    {anime.isNew && (
                        <div className="absolute top-2 left-2 z-10">
                            <span className="bg-accent-pink text-surface-deep font-label-sm text-[10px] px-2 py-0.5 rounded-full uppercase font-bold">
                                New
                            </span>
                        </div>
                    )}
                </div>
                <div className="p-3 bg-gradient-to-b from-surface-container/90 to-surface-container rounded-b-[inherit]">
                    <h3
                        className={`font-title-lg text-on-surface leading-tight font-bold truncate ${
                            isHovered
                                ? 'text-[14px] text-primary mb-0.5'
                                : 'text-[15px]'
                        }`}
                    >
                        {anime.title}
                    </h3>

                    <p className="text-[11px] text-on-surface-variant">
                        {anime.genre} • {anime.year}
                    </p>

                    <div
                        className={`grid transition-all duration-300 ease-in-out ${
                            isHovered
                                ? 'grid-rows-[1fr] opacity-100 mt-2 pt-1.5 border-t border-outline-variant/20'
                                : 'grid-rows-[0fr] opacity-0'
                        }`}
                    >
                        <div className="overflow-hidden">
                            <div className="flex items-center gap-2 text-[10px] mb-2">
                                <span className="text-accent-pink font-bold">
                                    ★ {anime.rating}
                                </span>

                                <span className="border border-outline-variant px-1 rounded text-on-surface-variant text-[9px]">
                                    {anime.episodes}
                                </span>
                            </div>

                            <p className="text-[10px] text-on-surface-variant line-clamp-3 mb-3 leading-normal">
                                {anime.description}
                            </p>

                            <div className="flex gap-1.5">
                                <button className="bg-primary text-surface-deep px-2 py-1.5 rounded-md flex-1 flex justify-center items-center gap-0.5 font-bold text-[11px] hover:bg-primary-fixed-dim transition-colors cursor-pointer">
                                    <span className="material-symbols-outlined text-[14px]">
                                        play_arrow
                                    </span>

                                    Watch Now
                                </button>

                                <button className="border border-outline-variant text-on-surface w-7 h-7 rounded-md hover:bg-surface-elevated transition-colors flex items-center justify-center flex-shrink-0 cursor-pointer">
                                    <span className="material-symbols-outlined text-[14px]">
                                        add
                                    </span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Ghost Invisible Card Anchor */}
            <div className="w-full h-full opacity-0 pointer-events-none" />
        </div>
    );
}

export function TrendingSection() {
    return (
        <section className="relative px-4">
            <div className="flex items-center justify-between mb-6">
                <h2 className="font-headline-md text-headline-md text-primary">
                    Trending Anime
                </h2>

                <a
                    className="text-secondary hover:text-primary font-label-md text-label-md transition-colors flex items-center gap-1"
                    href="#"
                >
                    View All{' '}
                    <span className="material-symbols-outlined text-sm">
                        chevron_right
                    </span>
                </a>
            </div>

            <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-20 pt-6 pl-10" style={{ overflowY: 'visible' }}>
                {trendingAnime.map((anime) => (
                    <AnimeCardItem
                        key={anime.id}
                        anime={anime}
                    />
                ))}

                <div className="min-w-[200px] w-[200px] flex-shrink-0 rounded-xl overflow-hidden h-[300px] bg-surface-container-high border border-surface-variant animate-pulse flex items-center justify-center">
                    <span className="material-symbols-outlined text-outline-variant text-4xl">
                        image
                    </span>
                </div>

                <div className="min-w-[200px] w-[200px] flex-shrink-0 rounded-xl overflow-hidden h-[300px] bg-surface-container-high border border-surface-variant animate-pulse flex items-center justify-center">
                    <span className="material-symbols-outlined text-outline-variant text-4xl">
                        image
                    </span>
                </div>
            </div>
        </section>
    );
}