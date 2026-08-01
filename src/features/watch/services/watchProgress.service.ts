import { normalizeWatchProgress } from '../transformers/watchProgress.transformer';
import { WatchProgress } from '../types/watch-progress.types';

const storageKey = (episodeId: string) => `watch_progress_${episodeId}`;

export const watchProgressService = {
    loadProgress(episodeId: string): WatchProgress | null {
        if (typeof window === 'undefined') {
            return null;
        }
        const raw = localStorage.getItem(storageKey(episodeId));
        if (!raw) {
            return null;
        }
        try {
            return normalizeWatchProgress(JSON.parse(raw) as WatchProgress);
        } catch {
            return null;
        }
    },
    saveProgress(episodeId: string, currentTime: number, duration: number): WatchProgress | null {
        if (typeof window === 'undefined') {
            return null;
        }
        const progress = normalizeWatchProgress({
            episodeId,
            currentTime,
            duration,
            percentage: 0,
            completed: false,
            updatedAt: new Date().toISOString(),
        });
        localStorage.setItem(storageKey(episodeId), JSON.stringify(progress));
        return progress;
    },
};
