import { episodeData } from '../data/episode.data';
import { transformNavigationApiToUI } from '../transformers/episode.transformer';
import { EpisodeNavigation } from '../types/episode.ui.types';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const episodeService = {
    async getNavigationContext(
        seriesSlug: string,
        seasonNumber: number,
        episodeNumber: number
    ): Promise<EpisodeNavigation | null> {
        await delay(120);

        const episodes = episodeData
            .filter(item => item.series.slug === seriesSlug && item.seasonNumber === seasonNumber)
            .sort((a, b) => a.episodeNumber - b.episodeNumber);

        const currentIndex = episodes.findIndex(item => item.episodeNumber === episodeNumber);
        if (currentIndex === -1) {
            return null;
        }

        return transformNavigationApiToUI({
            current: episodes[currentIndex],
            previous: currentIndex > 0 ? episodes[currentIndex - 1] : null,
            next: currentIndex < episodes.length - 1 ? episodes[currentIndex + 1] : null,
            hasNextSeason: seasonNumber < episodes[currentIndex].series.totalSeasons,
            currentSeason: seasonNumber,
            totalSeasons: episodes[currentIndex].series.totalSeasons,
        });
    },
};
