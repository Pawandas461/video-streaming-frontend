import { AppErrorCode } from './error.types';

export type PlayerStatus = 'idle' | 'loading' | 'playing' | 'buffering' | 'error' | 'ended';

export interface PlayerPreferences {
    quality: 'auto' | '360' | '480' | '720' | '1080' | '2160';
    speed: 0.5 | 0.75 | 1 | 1.25 | 1.5 | 2;
    volume: number;
    isMuted: boolean;
    autoplay: boolean;
    subtitles: boolean;
    subtitleLanguage: string;
}

export interface PlayerErrorState {
    code: AppErrorCode;
    message: string;
    retryable: boolean;
}
