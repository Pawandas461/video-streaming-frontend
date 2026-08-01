import { WatchProgress } from '../types/watch-progress.types';

export function normalizeWatchProgress(progress: WatchProgress): WatchProgress {
    const safeDuration = Math.max(progress.duration, 1);
    const safeCurrent = Math.max(0, Math.min(progress.currentTime, safeDuration));
    const percentage = Math.round((safeCurrent / safeDuration) * 100);

    return {
        ...progress,
        currentTime: safeCurrent,
        percentage,
        completed: percentage >= 90,
    };
}
