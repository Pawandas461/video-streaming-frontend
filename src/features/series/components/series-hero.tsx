/**
 * Series Hero Section
 * Displays main series information with backdrop image
 * Presentational component - receives all props, no data fetching
 */

'use client';

import { SeriesDetail } from '../types/series.types';

interface SeriesHeroProps {
    series: SeriesDetail;
    onPlay?: () => void;
    onAddToList?: () => void;
}

export function SeriesHero({ series, onPlay, onAddToList }: SeriesHeroProps) {
    return (
        <section className="relative w-full h-[819px] min-h-[600px] bg-surface-deep overflow-hidden">
            <div className="absolute inset-0 w-full h-full">
                <img
                    alt={`${series.title} hero background`}
                    className="w-full h-full object-cover object-center opacity-80"
                    src={series.heroImage}
                />
                <div className="absolute inset-0 hero-gradient" />
            </div>

            <div className="absolute bottom-0 left-0 w-full px-margin-desktop max-w-container-max mx-auto pb-24 z-10 flex flex-col justify-end h-full">
                <div className="max-w-2xl">
                    <div className="flex flex-wrap gap-2 mb-4">
                        {series.contentType === 'anime' && (
                            <span className="bg-accent-pink text-surface-deep font-label-sm text-label-sm px-3 py-1 rounded-full uppercase tracking-wider">
                                ANIME
                            </span>
                        )}
                        {series.status === 'completed' && (
                            <span className="bg-tertiary text-on-tertiary font-label-sm text-label-sm px-3 py-1 rounded-full uppercase tracking-wider">
                                COMPLETED
                            </span>
                        )}
                        {series.status === 'airing' && (
                            <span className="bg-accent-pink text-surface-deep font-label-sm text-label-sm px-3 py-1 rounded-full uppercase tracking-wider">
                                NOW AIRING
                            </span>
                        )}
                        <span className="bg-tertiary text-on-tertiary font-label-sm text-label-sm px-3 py-1 rounded-full">
                            {series.totalSeasons} {series.totalSeasons === 1 ? 'Season' : 'Seasons'}
                        </span>
                    </div>

                    <h1 className="font-display-lg text-display-lg text-primary mb-4 shadow-sm drop-shadow-lg leading-tight">
                        {series.title}
                    </h1>

                    <div className="flex flex-wrap gap-3 mb-4 text-on-surface-variant font-label-md text-label-md">
                        <div className="flex items-center gap-1">
                            <span className="text-accent-pink">★</span>
                            <span className="font-label-md text-label-md text-on-surface">{series.rating}/5</span>
                        </div>
                        <span>•</span>
                        <span>{new Date(series.releaseDate).getFullYear()}</span>
                        <span>•</span>
                        <span>{series.genres.join(', ')}</span>
                    </div>

                    <p className="font-body-lg text-body-lg text-on-surface-variant mb-8 line-clamp-3 max-w-xl">
                        {series.description}
                    </p>

                    {series.creators && series.creators.length > 0 && (
                        <div className="mb-8">
                            <p className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider mb-2">
                                Creators
                            </p>
                            <p className="font-body-md text-body-md text-on-surface">{series.creators.join(', ')}</p>
                        </div>
                    )}

                    <div className="flex items-center gap-4 flex-wrap">
                        <button
                            onClick={onPlay}
                            className="bg-primary text-surface-deep font-title-lg text-title-lg px-8 py-3 rounded-lg hover:scale-105 transition-transform duration-200 flex items-center gap-2"
                        >
                            <span className="material-symbols-outlined">play_arrow</span>
                            {series.isStandalone ? 'Play Video' : 'Play Season 1 EP-1'}
                        </button>

                        <button
                            onClick={onAddToList}
                            className="border border-outline-variant text-primary font-title-lg text-title-lg px-8 py-3 rounded-lg hover:bg-surface-elevated transition-colors duration-200 flex items-center gap-2 bg-surface-deep/50 backdrop-blur-sm"
                        >
                            <span className="material-symbols-outlined">add</span>
                            My List
                        </button>

                        <button className="border border-outline-variant text-primary font-title-lg text-title-lg px-4 py-3 rounded-lg hover:bg-surface-elevated transition-colors duration-200 flex items-center gap-2 bg-surface-deep/50 backdrop-blur-sm">
                            <span className="material-symbols-outlined">share</span>
                            Share
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
