import { PlayerPreferences } from '../types/player.types';

const STORAGE_KEY = 'watch_player_preferences_v1';

const DEFAULT_PREFERENCES: PlayerPreferences = {
    quality: '720',
    speed: 1,
    volume: 0.8,
    isMuted: false,
    autoplay: true,
    subtitles: true,
    subtitleLanguage: 'en',
};

export const playerPreferencesService = {
    load(): PlayerPreferences {
        if (typeof window === 'undefined') {
            return DEFAULT_PREFERENCES;
        }

        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) {
            return DEFAULT_PREFERENCES;
        }

        try {
            return { ...DEFAULT_PREFERENCES, ...JSON.parse(raw) };
        } catch {
            return DEFAULT_PREFERENCES;
        }
    },
    save(preferences: PlayerPreferences) {
        if (typeof window === 'undefined') {
            return;
        }
        localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences));
    },
};
