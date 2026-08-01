'use client';

import { useState } from 'react';

export function useEpisodeEngagement() {
    const [isLiked, setIsLiked] = useState(false);
    const [isInList, setIsInList] = useState(false);

    return {
        isLiked,
        isInList,
        toggleLike: () => setIsLiked(prev => !prev),
        toggleList: () => setIsInList(prev => !prev),
    };
}
