/**
 * Frontend UI Models
 * These are optimized for components and NEVER include nested objects
 * Transform API responses to these types using series.utils.ts
 */

export interface SeriesDetail {
    id: string;
    slug: string;
    title: string;
    description: string;
    rating: number;
    totalSeasons: number;
    contentType: 'movie' | 'series' | 'anime';
    genres: string[];
    releaseDate: string;
    status: 'completed' | 'airing' | 'upcoming';
    heroImage: string;
    posterImage?: string;
    creators: string[];
    isStandalone?: boolean;
}

export interface Season {
    id: string;
    number: number;
    title: string;
    episodeCount: number;
}

export interface Episode {
    id: string;
    seasonId?: string;
    episodeNumber: number;
    seasonNumber: number;
    title: string;
    duration: string;
    description: string;
    image: string;
    releaseDate: string;
    watched?: boolean;
    progress?: number;
}

export interface CastMember {
    id: string;
    name: string;
    role: string;
    image: string;
    character?: string;
}

export interface Review {
    id: string;
    author: string;
    authorImage: string;
    rating: number;
    text: string;
    createdAt: string;
    helpful: number;
}

export interface PaginatedResponse<T> {
    data: T[];
    pagination: {
        page: number;
        limit: number;
        total: number;
        hasMore: boolean;
    };
}

export interface SeriesPageData {
    series: SeriesDetail;
    seasons: Season[];
    cast: CastMember[];
}

export interface ErrorState {
    type: 'not_found' | 'network_error' | 'server_error' | 'image_error';
    message: string;
    canRetry: boolean;
}
