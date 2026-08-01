/**
 * Cast Section
 * Displays list of cast members
 * Presentational component
 */

'use client';

import { CastMember } from '../types/series.types';

interface CastCardProps {
    member: CastMember;
}

function CastCard({ member }: CastCardProps) {
    return (
        <div className="text-center rounded-xl bg-surface-container border border-outline-variant/20 p-5 transition-colors duration-200 hover:bg-surface-elevated">
            <div className="mb-3">
                <img
                    src={member.image}
                    alt={member.name}
                    className="w-20 h-20 rounded-full mx-auto object-cover border border-outline-variant/30"
                />
            </div>

            <h3 className="font-title-lg text-title-lg text-on-surface mb-1">{member.name}</h3>

            <p className="font-body-md text-body-md text-on-surface-variant">{member.role}</p>
            {member.character && (
                <p className="font-label-sm text-label-sm text-on-surface-variant mt-1">as {member.character}</p>
            )}
        </div>
    );
}

interface CastSectionProps {
    cast: CastMember[];
    isLoading?: boolean;
}

export function CastSection({ cast, isLoading }: CastSectionProps) {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between mb-6">
                <h2 className="font-headline-md text-headline-md text-primary">
                    Cast & Crew
                </h2>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {cast.map(member => (
                    <CastCard key={member.id} member={member} />
                ))}
            </div>

            {cast.length === 0 && !isLoading && (
                <div className="text-center py-12">
                    <p className="font-body-md text-body-md text-on-surface-variant">No cast information available</p>
                </div>
            )}
        </div>
    );
}
