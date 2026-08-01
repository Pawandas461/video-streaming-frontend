export type AnalyticsEvent =
    | 'episode_started'
    | 'episode_paused'
    | 'episode_seek'
    | 'quality_changed'
    | 'fullscreen_toggled'
    | 'episode_completed'
    | 'episode_changed'
    | 'playback_error';
