"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

interface PublicVideo {
  _id: string;
  title: string;
  thumbnailUrl?: string;
  durationSec?: number;
  masterPlaylistUrl?: string;
}

function formatDuration(seconds?: number) {
  if (!seconds && seconds !== 0) return null;
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export default function Home() {
  const [videos, setVideos] = useState<PublicVideo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const res = await fetch(`${API_URL}/videos`);
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || "Failed to load videos");
        setVideos(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load videos");
      } finally {
        setLoading(false);
      }
    };
    fetchVideos();
  }, []);

  return (
    <main className="min-h-screen px-6 py-8">
      <h1 className="text-xl font-semibold mb-6">Videos</h1>

      {loading && <p className="text-sm">Loading videos...</p>}
      {error && <p className="text-sm text-red-500">{error}</p>}
      {!loading && !error && videos.length === 0 && (
        <p className="text-sm text-black/60 dark:text-white/60">No videos available yet.</p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {videos.map((video) => (
          <Link
            key={video._id}
            href={`/watch/${video._id}`}
            className="group flex flex-col gap-2"
          >
            <div className="aspect-video w-full rounded-lg overflow-hidden bg-black/[.05] dark:bg-white/[.08] relative">
              {video.thumbnailUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={video.thumbnailUrl}
                  alt={video.title}
                  className="w-full h-full object-cover group-hover:opacity-90 transition-opacity"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-xs text-black/40 dark:text-white/40">
                  No thumbnail
                </div>
              )}
              {formatDuration(video.durationSec) && (
                <span className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-black/80 text-white text-xs">
                  {formatDuration(video.durationSec)}
                </span>
              )}
            </div>
            <p className="text-sm font-medium leading-snug line-clamp-2">{video.title}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
