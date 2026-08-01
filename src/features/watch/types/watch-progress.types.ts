export interface WatchProgress {
    episodeId: string;
    currentTime: number;
    duration: number;
    percentage: number;
    completed: boolean;
    updatedAt: string;
}

export interface PendingProgressSync {
    episodeId: string;
    currentTime: number;
    duration: number;
    savedAt: string;
}
