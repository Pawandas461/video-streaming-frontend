export interface SubtitleTrack {
    language: string;
    label: string;
    src: string;
    default: boolean;
}

export interface VideoSource {
    quality: 'auto' | '360' | '480' | '720' | '1080' | '2160';
    type: 'hls' | 'mp4' | 'dash';
    streamType: 'hls' | 'mp4';
    manifestUrl?: string;
    url?: string;
    fileSize?: number;
    bitrate?: number;
}
