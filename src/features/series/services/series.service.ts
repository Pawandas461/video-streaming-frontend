/**
 * Series Service Layer
 * This abstracts data fetching - currently uses dummy data, but easily swaps to API
 * Components never call this directly - they import types and data through other patterns
 */

import { SeriesDetail, Season, Episode, CastMember, Review, PaginatedResponse } from '../types/series.types';
import { seriesList, seasonsList, episodesList, castList, reviewsList } from '../data/series.data';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const seriesService = {
    /**
     * Fetch series by slug
     * Returns null if not found (404 case)
     */
    async getSeriesBySlug(slug: string): Promise<SeriesDetail | null> {
        await delay(300); // Simulate network delay

        const series = seriesList.find(s => s.slug === slug);
        if (!series) {
            console.error(`Series not found: ${slug}`);
            return null;
        }
        return series;
    },

    /**
     * Get all series (for ISR static generation)
     */
    async getAllSeries(): Promise<SeriesDetail[]> {
        await delay(100);
        return seriesList;
    },

    /**
     * Fetch seasons for a series
     * Returns only seasons for that series
     */
    async getSeasons(seriesId: string): Promise<Season[]> {
        await delay(200);

        // Map series IDs to season prefixes
        const seriesSlugMap: Record<string, string> = {
            '1': 'neon',
            '2': 'shadow',
            '3': 'mecha',
            '4': 'whispers',
            '5': 'rebellion',
        };

        const prefix = seriesSlugMap[seriesId];
        if (!prefix) return [];

        return seasonsList.filter(s => s.id.includes(`-${prefix}`));
    },

    /**
     * Fetch episodes for a specific season
     * Pagination-ready: returns only limit episodes per page
     */
    async getEpisodes(seasonId: string, page: number = 1, limit: number = 8): Promise<PaginatedResponse<Episode>> {
        await delay(250);

        // Map season IDs to their episode number ranges
        const seasonMap: Record<string, { prefix: string; number: number }> = {
            's1-neon': { prefix: 'ep-', number: 1 },
            's2-neon': { prefix: 'ep-', number: 2 },
            's3-neon': { prefix: 'ep-', number: 3 },
            's1-shadow': { prefix: 'ep-', number: 1 },
            's2-shadow': { prefix: 'ep-', number: 2 },
            's1-mecha': { prefix: 'ep-', number: 1 },
            's2-mecha': { prefix: 'ep-', number: 2 },
            's1-whispers': { prefix: 'ep-', number: 1 },
            's1-rebellion': { prefix: 'ep-', number: 1 },
            's2-rebellion': { prefix: 'ep-', number: 2 },
        };

        // Filter episodes for this season by matching seasonId and seasonNumber
        let seasonEpisodes: Episode[] = [];

        if (seasonId === 's1-neon') {
            seasonEpisodes = episodesList.filter(ep =>
                ep.id.startsWith('ep-') &&
                !ep.id.includes('shadow') &&
                !ep.id.includes('mecha') &&
                !ep.id.includes('whispers') &&
                !ep.id.includes('rebellion') &&
                ep.seasonNumber === 1 &&
                (ep.id.includes('s1') || ep.seasonNumber === 1)
            );
        } else if (seasonId === 's1-shadow') {
            seasonEpisodes = episodesList.filter(ep =>
                ep.id.includes('shadow') &&
                ep.seasonNumber === 1
            );
        }

        // Paginate
        const start = (page - 1) * limit;
        const end = start + limit;
        const paginatedEpisodes = seasonEpisodes.slice(start, end);

        return {
            data: paginatedEpisodes,
            pagination: {
                page,
                limit,
                total: seasonEpisodes.length,
                hasMore: end < seasonEpisodes.length,
            },
        };
    },

    /**
     * Fetch cast for a series
     */
    async getCast(seriesId: string): Promise<CastMember[]> {
        await delay(200);

        // For now, return same cast for all series
        // In real app, would query by seriesId
        return castList;
    },

    /**
     * Fetch reviews for a series with pagination
     */
    async getReviews(seriesId: string, page: number = 1, limit: number = 6): Promise<PaginatedResponse<Review>> {
        await delay(300);

        // Paginate reviews
        const start = (page - 1) * limit;
        const end = start + limit;
        const paginatedReviews = reviewsList.slice(start, end);

        return {
            data: paginatedReviews,
            pagination: {
                page,
                limit,
                total: reviewsList.length,
                hasMore: end < reviewsList.length,
            },
        };
    },

    /**
     * Get average rating (helper)
     */
    async getAverageRating(seriesId: string): Promise<number> {
        const reviews = await this.getReviews(seriesId, 1, 1000); // Get all
        if (reviews.data.length === 0) return 0;

        const sum = reviews.data.reduce((acc, r) => acc + r.rating, 0);
        return Math.round((sum / reviews.data.length) * 10) / 10;
    },
};
