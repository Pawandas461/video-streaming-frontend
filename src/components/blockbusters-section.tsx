'use client';
import { useState } from 'react';

interface BlockbusterCard {
    id: number;
    title: string;
    genre: string;
    year: string;
    rating: number;
    description: string;
    image: string;
    isLarge?: boolean;
    isTopMovie?: boolean;
}

const blockbusters: BlockbusterCard[] = [
    {
        id: 1,
        title: 'Rise of the Rebellion',
        genre: 'Action',
        year: '2024',
        rating: 4.9,
        description:
            'An epic tale of courage and destiny. A young warrior rises against a tyrannical empire, uniting fragmented tribes to reclaim their homeland in a visually stunning spectacle.',
        image:
            'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=600&q=80',
        isLarge: true,
        isTopMovie: true,
    },
    {
        id: 2,
        title: 'Mystic Weapon',
        genre: 'Fantasy',
        year: '2022',
        rating: 4.3,
        description:
            'An ancient artifact awakens in the modern day, forcing an ordinary individual to confront dark mystical forces to protect their city.',
        image:
            'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=600&q=80',
    },
];

function BlockbusterCard({ movie }: { movie: BlockbusterCard }) {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <div
            className={`relative transition-all duration-300 ease-out cursor-pointer
                ${movie.isLarge ? 'lg:col-span-2 h-[300px]' : 'h-[300px]'}
            `}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Outer Expansion Space */}
            <div className="absolute -inset-6">
                <div className={`absolute inset-6 rounded-2xl overflow-hidden bg-surface-container border border-transparent shadow-lg transform translate-z-0 transition-all duration-300 ease-out flex flex-col
                        ${isHovered ? 'z-50 scale-[1.03] shadow-2xl border-outline-variant/30' : 'scale-100'}
                    `}
                >
                    <div className={`relative overflow-hidden rounded-t-2xl w-full transition-all duration-300 bg-black/20
                            ${isHovered ? 'flex-[0_0_110px]' : 'flex-[1_1_280px]'}
                            
                        `}
                    >
                        
                        <img
                            src={movie.image}
                            alt={movie.title}
                            className={`w-full h-full object-cover transition-transform duration-500
                                ${isHovered ? 'scale-105' : 'scale-100'}
                            `}
                        />

                        {/* Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-surface-deep via-surface-deep/40 to-transparent" />

                        {/* Default Card Content */}
                        {!isHovered && (
                            <div className="absolute bottom-0 left-0 w-full p-6 flex justify-between items-end">
                                <div>
                                    {movie.isTopMovie && (
                                        <div className="flex items-center gap-2 mb-2">
                                            <span className="bg-primary-container text-on-primary-container font-label-sm text-[10px] px-2 py-0.5 rounded-full font-bold">
                                                Top 10
                                            </span>

                                            <span className="text-on-surface font-label-sm text-label-sm">
                                                {movie.genre}
                                            </span>
                                        </div>
                                    )}

                                    <h3
                                        className={`font-bold text-on-surface leading-tight
                                            ${
                                                movie.isLarge
                                                    ? 'text-[28px]'
                                                    : 'text-[22px]'
                                            }
                                        `}
                                    >
                                        {movie.title}
                                    </h3>

                                    {!movie.isLarge && (
                                        <p className="font-label-sm text-label-sm text-on-surface-variant mt-1">
                                            {movie.genre} • {movie.year}
                                        </p>
                                    )}
                                </div>

                                {movie.isLarge && (
                                    <button className="w-12 h-12 rounded-full bg-primary text-surface-deep flex items-center justify-center hover:scale-110 transition-transform shadow-lg">
                                        <span className="material-symbols-outlined">
                                            play_arrow
                                        </span>
                                    </button>
                                )}
                            </div>
                        )}
                    </div>

                    <div
                        className={`grid transition-all duration-300 ease-in-out bg-gradient-to-b from-surface-container/95 to-surface-container rounded-b-2xl
                            ${
                                isHovered
                                    ? 'grid-rows-[1fr] opacity-100'
                                    : 'grid-rows-[0fr] opacity-0'
                            }
                        `}
                    >
                        <div className="overflow-hidden">
                            <div className="p-5">
                                <h3 className="font-title-lg text-primary truncate mb-1 text-[22px] font-bold">
                                    {movie.title}
                                </h3>

                                <div className="flex items-center gap-3 text-label-sm mb-3">
                                    <span className="text-accent-pink font-bold">
                                        ★ {movie.rating}/5
                                    </span>

                                    <span className="text-on-surface-variant">
                                        {movie.year}
                                    </span>

                                    {movie.isTopMovie && (
                                        <span className="bg-primary-container text-on-primary-container px-1.5 py-0.5 rounded text-[10px] uppercase font-bold">
                                            Top 10
                                        </span>
                                    )}
                                </div>

                                <p className="text-label-sm text-on-surface-variant line-clamp-2 mb-4 leading-relaxed text-[13px]">
                                    {movie.description}
                                </p>

                                {/* Interactive Row */}
                                <div className="flex gap-3">
                                    <button className="bg-primary text-surface-deep px-4 py-2 rounded-lg flex-1 flex justify-center items-center gap-2 font-title-lg text-[14px] hover:bg-primary-fixed-dim transition-colors font-bold">
                                        <span className="material-symbols-outlined text-[20px]">
                                            play_arrow
                                        </span>
                                        Watch Now
                                    </button>

                                    <button className="border border-outline-variant text-on-surface w-10 h-10 rounded-lg hover:bg-surface-elevated transition-colors flex items-center justify-center flex-shrink-0" title="Add to List">
                                        <span className="material-symbols-outlined text-[20px]">
                                            add
                                        </span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export function IndianBlockbustersSection() {
    return (
        <section className="relative">
            <div className="flex items-center justify-between mb-6">
                <h2 className="font-headline-md text-headline-md text-primary">
                    Indian Blockbusters
                </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-12">
                {blockbusters.map((movie) => (
                    <BlockbusterCard
                        key={movie.id}
                        movie={movie}
                    />
                ))}
            </div>
        </section>
    );
}