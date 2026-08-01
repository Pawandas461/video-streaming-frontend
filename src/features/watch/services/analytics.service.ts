export const analyticsService = {
    track(event: string, payload?: Record<string, unknown>) {
        // Placeholder for future analytics provider integration.
        console.info(`[watch-analytics] ${event}`, payload ?? {});
    },
};
