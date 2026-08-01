/**
 * Season Selector
 * Shows season tabs and handles selection
 * Presentational component - receives all data and callbacks
 */

'use client';

import { Season } from '../types/series.types';

interface SeasonSelectorProps {
    seasons: Season[];
    selectedSeason: number;
    onSeasonChange: (seasonNumber: number) => void;
}

export function SeasonSelector({
    seasons,
    selectedSeason,
    onSeasonChange,
}: SeasonSelectorProps) {
    return (
        <div className="space-y-6">
            <div className="flex gap-4 border-b border-outline-variant/30 pb-4 overflow-x-auto">
                {seasons.map(season => (
                    <button
                        key={season.id}
                        onClick={() => onSeasonChange(season.number)}
                        className={`whitespace-nowrap pb-2 px-2 font-label-md text-label-md transition-colors ${selectedSeason === season.number
                                ? 'text-primary border-b-2 border-primary'
                                : 'text-on-surface-variant hover:text-primary'
                            }`}
                    >
                        Season {season.number}
                    </button>
                ))}
            </div>

            {seasons.find(s => s.number === selectedSeason) && (
                <div className="text-on-surface-variant">
                    <p className="font-title-lg text-title-lg text-on-surface mb-1">
                        {seasons.find(s => s.number === selectedSeason)?.title}
                    </p>
                    <p className="font-body-md text-body-md">
                        {seasons.find(s => s.number === selectedSeason)?.episodeCount} Episodes
                    </p>
                </div>
            )}
        </div>
    );
}
