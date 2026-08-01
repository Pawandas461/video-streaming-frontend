'use client';

import { useEffect, useRef } from 'react';
import { watchProgressService } from '../services/watchProgress.service';

export function useWatchProgress(episodeId: string, currentTime: number, duration: number, isPlaying: boolean) {
    const saveTimerRef = useRef<number | null>(null);

    useEffect(() => {
        const saved = watchProgressService.loadProgress(episodeId);
        if (saved && saved.currentTime > 0) {
            watchProgressService.saveProgress(episodeId, saved.currentTime, saved.duration);
        }
    }, [episodeId]);

    useEffect(() => {
        if (!isPlaying || duration <= 0) return;
        if (saveTimerRef.current) {
            window.clearTimeout(saveTimerRef.current);
        }

        saveTimerRef.current = window.setTimeout(() => {
            watchProgressService.saveProgress(episodeId, currentTime, duration);
        }, 10000);

        return () => {
            if (saveTimerRef.current) {
                window.clearTimeout(saveTimerRef.current);
            }
        };
    }, [episodeId, currentTime, duration, isPlaying]);

    useEffect(() => {
        if (!isPlaying && duration > 0) {
            watchProgressService.saveProgress(episodeId, currentTime, duration);
        }
    }, [episodeId, currentTime, duration, isPlaying]);
}
