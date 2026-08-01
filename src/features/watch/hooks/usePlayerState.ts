'use client';

import { useState } from 'react';
import { PlayerStatus } from '../types/player.types';

const TRANSITIONS: Record<PlayerStatus, PlayerStatus[]> = {
    idle: ['loading'],
    loading: ['playing', 'error'],
    playing: ['buffering', 'ended', 'error'],
    buffering: ['playing', 'error'],
    ended: ['loading'],
    error: ['loading'],
};

export function usePlayerState() {
    const [status, setStatus] = useState<PlayerStatus>('idle');

    const canTransitionTo = (next: PlayerStatus) => TRANSITIONS[status].includes(next);

    const transitionTo = (next: PlayerStatus) => {
        if (canTransitionTo(next)) {
            setStatus(next);
        }
    };

    return { status, transitionTo, canTransitionTo, setStatus };
}
