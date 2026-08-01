/**
 * API Response Types
 * These represent the shape of data returned from the backend API
 * DO NOT use these in components - transform them to UI models first
 */

export interface SeriesApiResponse {
    _id: string; // MongoDB ObjectId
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
}

export interface SeasonsApiResponse {
    seriesId: string;
    seasons: {
        _id: string;
        number: number;
        title: string;
        episodeCount: number;
    }[];
}

export interface EpisodesApiResponse {
    seasonId: string;
    episodes: {
        _id: string;
        episodeNumber: number;
        title: string;
        duration: string;
        description: string;
        image: string;
        releaseDate: string;
    }[];
    pagination: {
        page: number;
        limit: number;
        total: number;
        hasMore: boolean;
    };
}

export interface CastApiResponse {
    seriesId: string;
    cast: {
        _id: string;
        name: string;
        role: string;
        image: string;
    }[];
}

export interface ReviewsApiResponse {
    seriesId: string;
    reviews: {
        _id: string;
        author: string;
        authorImage: string;
        rating: number;
        text: string;
        createdAt: string;
        helpful: number;
    }[];
    pagination: {
        page: number;
        limit: number;
        total: number;
        hasMore: boolean;
    };
    averageRating: number;
}

export interface ApiError {
    code: string;
    message: string;
    timestamp: string;
}
