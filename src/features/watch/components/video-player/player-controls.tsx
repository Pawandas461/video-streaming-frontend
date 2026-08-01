'use client';

import { PlayerPreferences } from '../../types/player.types';

interface PlayerControlsProps {
    isPlaying: boolean;
    currentTime: number;
    duration: number;
    preferences: PlayerPreferences;
    onTogglePlayPause: () => void;
    onSeek: (time: number) => void;
    onSetVolume: (value: number) => void;
    onToggleMute: () => void;
    onToggleFullscreen: () => void;
    onSetSpeed: (speed: PlayerPreferences['speed']) => void;
}

const formatTime = (seconds: number) => {
    if (!Number.isFinite(seconds)) return '00:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
};

export function PlayerControls(props: PlayerControlsProps) {
    const {
        isPlaying,
        currentTime,
        duration,
        preferences,
        onTogglePlayPause,
        onSeek,
        onSetVolume,
        onToggleMute,
        onToggleFullscreen,
        onSetSpeed,
    } = props;

    return (
        <div className="bg-surface-container rounded-b-xl border-x border-b border-outline-variant/30 p-5">
            <input
                type="range"
                min={0}
                max={Math.max(duration, 1)}
                value={currentTime}
                onChange={e => onSeek(Number(e.target.value))}
                className="w-full mb-4 accent-[#c5fae3]"
            />

            <div className="flex flex-wrap items-center gap-3">
                <button
                    onClick={onTogglePlayPause}
                    className="bg-primary text-surface-deep font-title-lg text-title-lg px-6 py-2.5 rounded-lg hover:scale-105 transition-transform duration-200 flex items-center gap-2"
                >
                    <span className="material-symbols-outlined text-lg">
                        {isPlaying ? 'pause' : 'play_arrow'}
                    </span>
                    {isPlaying ? 'Pause' : 'Play'}
                </button>
                <button
                    onClick={onToggleMute}
                    className="border border-outline-variant text-primary font-title-lg text-title-lg px-5 py-2.5 rounded-lg hover:bg-surface-elevated transition-colors duration-200 flex items-center gap-2 bg-surface-deep/50 backdrop-blur-sm"
                >
                    <span className="material-symbols-outlined text-lg">
                        {preferences.isMuted ? 'volume_off' : 'volume_up'}
                    </span>
                    {preferences.isMuted ? 'Unmute' : 'Mute'}
                </button>
                <label className="flex items-center gap-2 font-label-md text-label-md text-on-surface-variant">
                    Volume
                    <input
                        type="range"
                        min={0}
                        max={1}
                        step={0.05}
                        value={preferences.volume}
                        onChange={e => onSetVolume(Number(e.target.value))}
                        className="accent-[#c5fae3]"
                    />
                </label>
                <label className="font-label-md text-label-md text-on-surface-variant">
                    Speed
                    <select
                        value={preferences.speed}
                        onChange={e => onSetSpeed(Number(e.target.value) as PlayerPreferences['speed'])}
                        className="ml-2 bg-surface-elevated text-on-surface rounded-lg px-3 py-2 border border-outline-variant/30"
                    >
                        {[0.5, 0.75, 1, 1.25, 1.5, 2].map(speed => (
                            <option key={speed} value={speed}>
                                {speed}x
                            </option>
                        ))}
                    </select>
                </label>
                <button
                    onClick={onToggleFullscreen}
                    className="border border-outline-variant text-primary font-title-lg text-title-lg px-5 py-2.5 rounded-lg hover:bg-surface-elevated transition-colors duration-200 flex items-center gap-2 bg-surface-deep/50 backdrop-blur-sm ml-auto"
                >
                    <span className="material-symbols-outlined text-lg">fullscreen</span>
                    Fullscreen
                </button>
                <span className="font-label-md text-label-md text-on-surface-variant">
                    {formatTime(currentTime)} / {formatTime(duration)}
                </span>
            </div>
        </div>
    );
}
