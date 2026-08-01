import { EpisodeApiResponse, EpisodeNavigationApiResponse } from '../types/episode.api.types';
import { Episode, EpisodeNavigation } from '../types/episode.ui.types';

export function transformEpisodeApiToUI(api: EpisodeApiResponse): Episode {
    return {
        ...api,
    };
}

export function transformNavigationApiToUI(api: EpisodeNavigationApiResponse): EpisodeNavigation {
    return {
        current: transformEpisodeApiToUI(api.current),
        next: api.next ? transformEpisodeApiToUI(api.next) : null,
        previous: api.previous ? transformEpisodeApiToUI(api.previous) : null,
        hasNextSeason: api.hasNextSeason,
        currentSeason: api.currentSeason,
        totalSeasons: api.totalSeasons,
    };
}
