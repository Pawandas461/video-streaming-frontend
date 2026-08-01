import Link from 'next/link';
import { EpisodeNavigation as EpisodeNavigationModel } from '../../types/episode.ui.types';

interface EpisodeNavigationProps {
    navigation: EpisodeNavigationModel;
}

function episodeHref(seriesSlug: string, season: number, episode: number) {
    return `/watch/${seriesSlug}/s/${season}/e/${episode}`;
}

export function EpisodeNavigation({ navigation }: EpisodeNavigationProps) {
    const seriesSlug = navigation.current.series.slug;

    return (
        <aside className="space-y-4 px-4">
            <h2 className="font-headline-md text-headline-md text-primary">Up Next</h2>

            {navigation.next ? (
                <Link
                    href={episodeHref(seriesSlug, navigation.next.seasonNumber, navigation.next.episodeNumber)}
                    className="block p-5 rounded-xl bg-surface-container border border-outline-variant/30 hover:border-primary/60 hover:bg-surface-elevated transition-colors"
                >
                    <p className="font-label-sm text-label-sm text-primary">NEXT EPISODE</p>
                    <p className="font-title-lg text-title-lg text-on-surface mt-1">
                        E{navigation.next.episodeNumber} · {navigation.next.title}
                    </p>
                    <p className="font-body-md text-body-md text-on-surface-variant mt-2 line-clamp-2">
                        {navigation.next.description}
                    </p>
                </Link>
            ) : (
                <div className="p-5 rounded-xl bg-surface-container border border-outline-variant/30">
                    <p className="font-label-sm text-label-sm text-primary">SEASON END</p>
                    <p className="font-title-lg text-title-lg text-on-surface mt-1">
                        {navigation.hasNextSeason ? `Season ${navigation.currentSeason + 1} coming up` : 'Series completed'}
                    </p>
                </div>
            )}

            {navigation.previous && (
                <Link
                    href={episodeHref(seriesSlug, navigation.previous.seasonNumber, navigation.previous.episodeNumber)}
                    className="block p-5 rounded-xl bg-surface-container border border-outline-variant/30 hover:border-primary/60 hover:bg-surface-elevated transition-colors"
                >
                    <p className="font-label-sm text-label-sm text-on-surface-variant">PREVIOUS EPISODE</p>
                    <p className="font-title-lg text-title-lg text-on-surface mt-1">
                        E{navigation.previous.episodeNumber} · {navigation.previous.title}
                    </p>
                    <p className="font-body-md text-body-md text-on-surface-variant mt-2 line-clamp-2">
                        {navigation.previous.description}
                    </p>
                </Link>
            )}

            <Link
                href={`/series/${seriesSlug}?season=${navigation.currentSeason}`}
                className="inline-flex items-center gap-2 bg-primary text-surface-deep font-title-lg text-title-lg px-8 py-3 rounded-lg hover:scale-105 transition-transform duration-200"
            >
                <span className="material-symbols-outlined text-lg">playlist_play</span>
                View All Episodes
            </Link>
        </aside>
    );
}
