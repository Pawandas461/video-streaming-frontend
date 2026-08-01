export interface SeriesSummary {
    id: string;
    slug: string;
    title: string;
    poster: string;
    genres: string[];
    totalSeasons: number;
    studio?: string;
}
