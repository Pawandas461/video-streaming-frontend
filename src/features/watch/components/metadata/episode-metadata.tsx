'use client';

import { Episode } from '../../types/episode.ui.types';
import { useEpisodeEngagement } from '../../hooks/useEpisodeEngagement';

interface EpisodeMetadataProps {
    episode: Episode;
}

export function EpisodeMetadata({ episode }: EpisodeMetadataProps) {
    const { isLiked, isInList, toggleLike, toggleList } = useEpisodeEngagement();

    return (
        <section className="space-y-5 px-4">
            <p className="font-headline-md text-headline-md text-primary">{episode.series.title}</p>
            <h1 className="font-headline-lg text-headline-lg text-on-surface">
                Episode {episode.episodeNumber}: {episode.title}
            </h1>
            <p className="font-label-md text-label-md text-on-surface-variant">
                S{episode.seasonNumber} • {episode.contentRating} • {episode.format.toUpperCase()} • {episode.releaseDate}
            </p>
            <div className="flex flex-wrap gap-3">
                <button
                    onClick={toggleLike}
                    className="border border-outline-variant text-primary font-title-lg text-title-lg px-5 py-2.5 rounded-lg hover:bg-surface-elevated transition-colors duration-200 flex items-center gap-2 bg-surface-deep/50 backdrop-blur-sm"
                >
                    <span className="material-symbols-outlined text-lg">{isLiked ? 'favorite' : 'thumb_up'}</span>
                    {isLiked ? 'Liked' : 'Like'}
                </button>
                <button className="border border-outline-variant text-primary font-title-lg text-title-lg px-5 py-2.5 rounded-lg hover:bg-surface-elevated transition-colors duration-200 flex items-center gap-2 bg-surface-deep/50 backdrop-blur-sm">
                    <span className="material-symbols-outlined text-lg">share</span>
                    Share
                </button>
                <button
                    onClick={toggleList}
                    className="border border-outline-variant text-primary font-title-lg text-title-lg px-5 py-2.5 rounded-lg hover:bg-surface-elevated transition-colors duration-200 flex items-center gap-2 bg-surface-deep/50 backdrop-blur-sm"
                >
                    <span className="material-symbols-outlined text-lg">{isInList ? 'check' : 'add'}</span>
                    {isInList ? 'In My List' : 'Add to My List'}
                </button>
            </div>
            <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed max-w-3xl">{episode.description}</p>
        </section>
    );
}
