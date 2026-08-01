'use client';

import { Episode } from '../../types/episode.ui.types';
import { CustomVideoPlayer } from '@/components/CustomVideoPlayer';

interface VideoPlayerContainerProps {
    episode: Episode;
}

export function VideoPlayerContainer({ episode }: VideoPlayerContainerProps) {
    // Find HLS source first, then fall back to mp4
    const hlsSource = episode.videoSources.find(
        (s) => s.type === 'hls' && s.manifestUrl
    );
    const masterPlaylistUrl = hlsSource?.manifestUrl;

    return (
        <CustomVideoPlayer
            masterPlaylistUrl={masterPlaylistUrl}
            videoSources={episode.videoSources}
            title={episode.title}
            description={episode.description}
            poster={episode.thumbnail}
        />
    );
}
