'use client';
import { useState } from 'react';

interface ContinueWatchingItem {
  id: string;
  title: string;
  image: string;
  progress: number; // percentage 0-100
  episode?: string;
  genre: string;
}

const continueWatching: ContinueWatchingItem[] = [
  {
    id: '1',
    title: 'Cyber Nexus',
    image: 'https://images.unsplash.com/photo-1536440936686-d82f1c8a88e2?w=400&h=600&fit=crop',
    progress: 45,
    episode: 'Ep 8/12',
    genre: 'Sci-Fi',
  },
  {
    id: '2',
    title: 'Soul Legacy',
    image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&h=600&fit=crop',
    progress: 70,
    episode: 'Ep 5/6',
    genre: 'Drama',
  },
  {
    id: '3',
    title: 'Quantum Drift',
    image: 'https://images.unsplash.com/photo-1478720568477-152d9e3287d3?w=400&h=600&fit=crop',
    progress: 20,
    episode: 'Ep 2/13',
    genre: 'Action',
  },
  {
    id: '4',
    title: 'Ethereal Wings',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=600&fit=crop',
    progress: 85,
    episode: 'Ep 9/10',
    genre: 'Fantasy',
  },
];

interface HoverModal {
  visible: boolean;
  itemId: string | null;
  x: number;
  y: number;
}

export function ContinueWatching() {
  const [hoverModal, setHoverModal] = useState<HoverModal>({
    visible: false,
    itemId: null,
    x: 0,
    y: 0,
  });

  const handleMouseEnter = (e: React.MouseEvent, itemId: string) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const container = (e.currentTarget as HTMLElement).closest('div[class*="relative"]');
    const containerRect = container?.getBoundingClientRect();
    setHoverModal({
      visible: true,
      itemId,
      x: rect.left - (containerRect?.left || 0) + rect.width / 2,
      y: rect.top - (containerRect?.top || 0) - 240,
    });
  };

  const handleModalMouseLeave = () => {
    setHoverModal({ visible: false, itemId: null, x: 0, y: 0 });
  };

  const currentItem = continueWatching.find(item => item.id === hoverModal.itemId);

  return (
    <div className="w-full relative overflow-hidden">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-headline-lg font-headline-lg text-on-surface">
          Continue Watching
        </h2>
        <a
          href="#"
          className="flex items-center gap-1 text-primary hover:text-on-surface transition-colors font-label-md text-label-md"
        >
          View All
          <span className="material-symbols-outlined text-lg">chevron_right</span>
        </a>
      </div>

      <div className="relative hide-scrollbar overflow-x-auto">
        <div className="flex gap-4 pb-4 min-w-min">
          {continueWatching.map(item => (
            <div
              key={item.id}
              className="hover-modal-wrapper relative flex-shrink-0 group cursor-pointer"
              onMouseEnter={e => handleMouseEnter(e, item.id)}
            >
              {/* Card */}
              <div className="relative w-64 h-96 rounded-lg overflow-hidden bg-surface-container">
                {/* Image */}
                <img
                  alt={item.title}
                  className="card-img w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  src={item.image}
                />

                {/* Overlay gradient */}
                <div className="card-overlay absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Progress bar at bottom */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-surface-deep">
                  <div
                    className="h-full bg-accent-pink transition-all duration-300"
                    style={{ width: `${item.progress}%` }}
                  />
                </div>

                {/* Title and progress at bottom */}
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                  <h3 className="font-label-md text-label-md truncate">{item.title}</h3>
                  <p className="text-xs text-gray-300 mt-1">{item.progress}% watched</p>
                </div>

                {/* Play button overlay */}
                <button className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="material-symbols-outlined text-5xl text-white bg-black/40 rounded-full p-4">
                    play_arrow
                  </span>
                </button>
              </div>
            </div>
          ))}

          {/* Placeholder cards for scroll indication */}
          <div className="flex-shrink-0 w-64 h-96 rounded-lg bg-surface-container/30 flex items-center justify-center">
            <span className="material-symbols-outlined text-4xl text-on-surface-variant">
              image
            </span>
          </div>
          <div className="flex-shrink-0 w-64 h-96 rounded-lg bg-surface-container/30 flex items-center justify-center">
            <span className="material-symbols-outlined text-4xl text-on-surface-variant">
              image
            </span>
          </div>
        </div>
      </div>

      {/* Hover Modal */}
      {hoverModal.visible && currentItem && (
        <div
          className="absolute bg-surface-elevated rounded-lg border border-outline-variant/30 shadow-2xl p-4 w-80 z-50"
          style={{
            left: `${hoverModal.x - 160}px`,
            top: `${hoverModal.y}px`,
            transform: 'translateX(-50%)',
          }}
          onMouseEnter={() => {
            // Keep modal visible when hovering over it
          }}
          onMouseLeave={handleModalMouseLeave}
        >
          <div className="space-y-3">
            <div>
              <h3 className="text-label-md font-label-md text-on-surface">{currentItem.title}</h3>
              <p className="text-xs text-on-surface-variant mt-1">{currentItem.genre}</p>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-xs text-on-surface-variant">Progress</span>
                <span className="text-label-sm font-label-sm text-primary">{currentItem.progress}%</span>
              </div>
              <div className="w-full h-1 bg-surface-container rounded-full overflow-hidden">
                <div
                  className="h-full bg-accent-pink"
                  style={{ width: `${currentItem.progress}%` }}
                />
              </div>
            </div>

            {currentItem.episode && (
              <p className="text-xs text-on-surface-variant">{currentItem.episode}</p>
            )}

            <div className="flex gap-2 pt-2">
              <button className="flex-1 flex items-center justify-center gap-2 bg-primary text-on-primary py-2 rounded-lg hover:bg-opacity-90 transition-all duration-200 font-label-sm text-label-sm">
                <span className="material-symbols-outlined text-lg">play_arrow</span>
                Continue
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
