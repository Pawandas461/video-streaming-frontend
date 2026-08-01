import { SubtitleTrack, VideoSource } from '@/shared/types/media.types';
import { SeriesSummary } from '@/shared/types/series-summary.types';

export interface Episode {
    id: string;
    seriesId: string;
    series: SeriesSummary;
    seasonNumber: number;
    episodeNumber: number;
    title: string;
    description: string;
    thumbnail: string;
    duration: number;
    releaseDate: string;
    contentRating: string;
    format: 'sub' | 'dub' | 'both';
    watched: boolean;
    progress: number;
    minimumAge: number;
    isRestricted: boolean;
    videoSources: VideoSource[];
    subtitles: SubtitleTrack[];
}

export interface EpisodeNavigation {
    current: Episode;
    next: Episode | null;
    previous: Episode | null;
    hasNextSeason: boolean;
    currentSeason: number;
    totalSeasons: number;
}
