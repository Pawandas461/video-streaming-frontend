import { Footer } from '@/components/footer';
import { Navbar } from '@/components/Navbar';
import { EpisodeNavigation as EpisodeNavigationModel } from '../types/episode.ui.types';
import { VideoPlayerContainer } from '../components/video-player/video-player-container';
import { EpisodeMetadata } from '../components/metadata/episode-metadata';
import { EpisodeNavigation } from '../components/navigation/episode-navigation';

interface EpisodeWatchPageViewProps {
    navigation: EpisodeNavigationModel;
}

export function EpisodeWatchPageView({ navigation }: EpisodeWatchPageViewProps) {
    return (
        <div className="bg-background text-on-background antialiased min-h-screen flex flex-col font-body-md">
            <Navbar />

            <main className="flex-grow pt-24 pb-20">
                <div className="max-w-container-max mx-auto px-margin-desktop flex flex-col gap-10">
                    <VideoPlayerContainer episode={navigation.current} />

                    <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                        <div className="lg:col-span-8">
                            <EpisodeMetadata episode={navigation.current} />
                        </div>
                        <div className="lg:col-span-4">
                            <EpisodeNavigation navigation={navigation} />
                        </div>
                    </section>
                </div>
            </main>

            <Footer />
        </div>
    );
}
