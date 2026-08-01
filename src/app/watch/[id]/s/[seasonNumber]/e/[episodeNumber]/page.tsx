import { notFound } from 'next/navigation';
import { episodeService } from '@/features/watch/services/episode.service';
import { EpisodeWatchPageView } from '@/features/watch/views/episode-watch-page-view';

interface WatchPageProps {
    params: Promise<{
        id: string;
        seasonNumber: string;
        episodeNumber: string;
    }>;
}

export default async function WatchPage({ params }: WatchPageProps) {
    const { id: seriesSlug, seasonNumber, episodeNumber } = await params;
    const season = Number(seasonNumber);
    const episode = Number(episodeNumber);

    const navigation = await episodeService.getNavigationContext(seriesSlug, season, episode);
    if (!navigation) {
        notFound();
    }

    return <EpisodeWatchPageView navigation={navigation} />;
}
