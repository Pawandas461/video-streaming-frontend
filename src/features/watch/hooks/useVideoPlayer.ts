'use client';

import { useEffect, useRef, useState } from 'react';
import { playerPreferencesService } from '../services/playerPreferences.service';
import { PlayerPreferences } from '../types/player.types';

interface UseVideoPlayerOptions {
    initialSrc: string;
}

export function useVideoPlayer({ initialSrc }: UseVideoPlayerOptions) {
    const videoRef = useRef<HTMLVideoElement | null>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const [isFullscreen, setIsFullscreen] = useState(false);
    const [preferences, setPreferences] = useState<PlayerPreferences>(() => playerPreferencesService.load());

    useEffect(() => {
        playerPreferencesService.save(preferences);
    }, [preferences]);

    useEffect(() => {
        const onFullscreenChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
        document.addEventListener('fullscreenchange', onFullscreenChange);
        return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
    }, []);

    const attachVideoRef = (node: HTMLVideoElement | null) => {
        videoRef.current = node;
        if (!node) return;
        node.src = initialSrc;
        node.volume = preferences.volume;
        node.muted = preferences.isMuted;
        node.playbackRate = preferences.speed;
    };

    const togglePlayPause = async () => {
        if (!videoRef.current) return;
        if (videoRef.current.paused) {
            await videoRef.current.play();
            setIsPlaying(true);
            return;
        }
        videoRef.current.pause();
        setIsPlaying(false);
    };

    const seek = (time: number) => {
        if (!videoRef.current) return;
        const target = Math.max(0, Math.min(time, duration || 0));
        videoRef.current.currentTime = target;
        setCurrentTime(target);
    };

    const setVolume = (value: number) => {
        const next = Math.max(0, Math.min(value, 1));
        setPreferences(prev => ({ ...prev, volume: next, isMuted: next === 0 ? true : prev.isMuted }));
        if (videoRef.current) {
            videoRef.current.volume = next;
        }
    };

    const toggleMute = () => {
        setPreferences(prev => {
            const next = { ...prev, isMuted: !prev.isMuted };
            if (videoRef.current) {
                videoRef.current.muted = next.isMuted;
            }
            return next;
        });
    };

    const toggleFullscreen = async () => {
        if (!videoRef.current) return;
        if (document.fullscreenElement) {
            await document.exitFullscreen();
            return;
        }
        await videoRef.current.requestFullscreen();
    };

    const setSpeed = (speed: PlayerPreferences['speed']) => {
        setPreferences(prev => ({ ...prev, speed }));
        if (videoRef.current) {
            videoRef.current.playbackRate = speed;
        }
    };

    const onTimeUpdate = () => {
        if (!videoRef.current) return;
        setCurrentTime(videoRef.current.currentTime);
    };

    const onLoadedMetadata = () => {
        if (!videoRef.current) return;
        setDuration(videoRef.current.duration || 0);
    };

    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);

    return {
        attachVideoRef,
        isPlaying,
        currentTime,
        duration,
        isFullscreen,
        preferences,
        togglePlayPause,
        seek,
        setVolume,
        toggleMute,
        toggleFullscreen,
        setSpeed,
        onTimeUpdate,
        onLoadedMetadata,
        onPlay,
        onPause,
    };
}
