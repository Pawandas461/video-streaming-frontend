import { VideoSource } from '@/shared/types/media.types';

export const testVideoSources: VideoSource[] = [
    {
        quality: '720',
        type: 'mp4',
        streamType: 'mp4',
        url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    },
    {
        quality: 'auto',
        type: 'hls',
        streamType: 'hls',
        manifestUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
    },
];
