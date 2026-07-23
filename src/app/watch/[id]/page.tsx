"use client";

import { useEffect, useRef, useState } from "react";
import { useParams } from "next/navigation";
import Hls from "hls.js";
import { useAuthModal } from "@/context/AuthModalContext";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

type VideoStatus = "processing" | "ready" | "failed";

interface Rendition {
  label: string;
  playlistUrl: string;
  width: number;
  height: number;
}

interface VideoDetail {
  _id: string;
  title: string;
  description: string;
  status: VideoStatus;
  masterPlaylistUrl?: string;
  renditions: Rendition[];
  errorMessage?: string;
}

const PLAYBACK_RATES = [0.5, 1, 1.25, 1.5, 2];

export default function WatchPage() {
  const params = useParams<{ id: string }>();
  const { isLoggedIn, openModal } = useAuthModal();

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const hlsRef = useRef<Hls | null>(null);

  const [video, setVideo] = useState<VideoDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [levels, setLevels] = useState<{ index: number; label: string }[]>([]);
  const [currentLevel, setCurrentLevel] = useState(-1); // -1 = Auto
  const [playbackRate, setPlaybackRate] = useState(1);

  useEffect(() => {
    const fetchVideo = async () => {
      try {
        const res = await fetch(`${API_URL}/videos/${params.id}`);
        if (res.status === 404) {
          setNotFound(true);
          return;
        }
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || "Failed to load video");
        setVideo(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load video");
      } finally {
        setLoading(false);
      }
    };
    fetchVideo();
  }, [params.id]);

  useEffect(() => {
    if (!video || video.status !== "ready" || !video.masterPlaylistUrl || !isLoggedIn) {
      return;
    }
    const videoEl = videoRef.current;
    if (!videoEl) return;

    if (Hls.isSupported()) {
      const hls = new Hls();
      hlsRef.current = hls;
      hls.loadSource(video.masterPlaylistUrl);
      hls.attachMedia(videoEl);

      hls.on(Hls.Events.MANIFEST_PARSED, (_evt, data) => {
        setLevels(
          data.levels.map((lvl, index) => ({
            index,
            label: `${lvl.height}p`,
          })),
        );
      });

      hls.on(Hls.Events.ERROR, (_evt, data) => {
        if (data.fatal) {
          setError("Playback error. Trying to recover...");
          switch (data.type) {
            case Hls.ErrorTypes.NETWORK_ERROR:
              hls.startLoad();
              break;
            case Hls.ErrorTypes.MEDIA_ERROR:
              hls.recoverMediaError();
              break;
            default:
              hls.destroy();
              break;
          }
        }
      });

      return () => {
        hls.destroy();
        hlsRef.current = null;
      };
    } else if (videoEl.canPlayType("application/vnd.apple.mpegurl")) {
      videoEl.src = video.masterPlaylistUrl;
      setLevels(
        video.renditions.map((r, index) => ({
          index,
          label: r.label,
        })),
      );
    } else {
      setError("HLS playback is not supported in this browser.");
    }
  }, [video, isLoggedIn]);

  const handleQualityChange = (index: number) => {
    setCurrentLevel(index);
    if (hlsRef.current) {
      hlsRef.current.currentLevel = index;
    }
  };

  const handlePlaybackRateChange = (rate: number) => {
    setPlaybackRate(rate);
    if (videoRef.current) {
      videoRef.current.playbackRate = rate;
    }
  };

  const skip = (seconds: number) => {
    if (videoRef.current) {
      videoRef.current.currentTime = Math.max(0, videoRef.current.currentTime + seconds);
    }
  };

  const retryPlayback = () => {
    setError(null);
    hlsRef.current?.startLoad();
  };

  if (loading) {
    return (
      <main className="min-h-screen px-6 py-8">
        <p className="text-sm">Loading...</p>
      </main>
    );
  }

  if (notFound) {
    return (
      <main className="min-h-screen px-6 py-8">
        <p className="text-sm text-black/60 dark:text-white/60">Video not found.</p>
      </main>
    );
  }

  if (!video) {
    return (
      <main className="min-h-screen px-6 py-8">
        <p className="text-sm text-red-500">{error ?? "Something went wrong."}</p>
      </main>
    );
  }

  if (video.status === "processing") {
    return (
      <main className="min-h-screen px-6 py-8">
        <h1 className="text-lg font-semibold mb-2">{video.title}</h1>
        <p className="text-sm text-black/60 dark:text-white/60">
          This video is still processing. Check back shortly.
        </p>
      </main>
    );
  }

  if (video.status === "failed") {
    return (
      <main className="min-h-screen px-6 py-8">
        <h1 className="text-lg font-semibold mb-2">{video.title}</h1>
        <p className="text-sm text-red-500">
          This video failed to process{video.errorMessage ? `: ${video.errorMessage}` : "."}
        </p>
      </main>
    );
  }

  if (!isLoggedIn) {
    return (
      <main className="min-h-screen px-6 py-8">
        <h1 className="text-lg font-semibold mb-2">{video.title}</h1>
        <p className="text-sm mb-4 text-black/60 dark:text-white/60">
          Sign in to watch this video.
        </p>
        <button
          onClick={() => openModal("login")}
          className="px-4 py-2 rounded-full bg-foreground text-background text-sm font-medium hover:bg-[#383838] dark:hover:bg-[#ccc] transition-colors"
        >
          Sign in
        </button>
      </main>
    );
  }

  if (video.renditions.length === 0) {
    return (
      <main className="min-h-screen px-6 py-8">
        <h1 className="text-lg font-semibold mb-2">{video.title}</h1>
        <p className="text-sm text-red-500">No playable quality is available for this video.</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen px-6 py-8 max-w-3xl mx-auto">
      <div className="aspect-video w-full rounded-lg overflow-hidden bg-black mb-4">
        <video ref={videoRef} controls className="w-full h-full" />
      </div>

      {error && (
        <div className="mb-4 flex items-center gap-3 text-sm text-red-500">
          <span>{error}</span>
          <button onClick={retryPlayback} className="underline">
            Retry
          </button>
        </div>
      )}

      <div className="flex flex-wrap gap-4 mb-6 text-sm">
        <label className="flex items-center gap-2">
          Quality
          <select
            value={currentLevel}
            onChange={(e) => handleQualityChange(Number(e.target.value))}
            className="px-2 py-1 rounded border border-black/[.08] dark:border-white/[.145] bg-transparent"
          >
            <option value={-1}>Auto</option>
            {levels.map((lvl) => (
              <option key={lvl.index} value={lvl.index}>
                {lvl.label}
              </option>
            ))}
          </select>
        </label>

        <label className="flex items-center gap-2">
          Speed
          <select
            value={playbackRate}
            onChange={(e) => handlePlaybackRateChange(Number(e.target.value))}
            className="px-2 py-1 rounded border border-black/[.08] dark:border-white/[.145] bg-transparent"
          >
            {PLAYBACK_RATES.map((rate) => (
              <option key={rate} value={rate}>
                {rate}x
              </option>
            ))}
          </select>
        </label>

        <button
          onClick={() => skip(-10)}
          className="px-3 py-1 rounded-full border border-black/[.08] dark:border-white/[.145] hover:bg-[#f2f2f2] dark:hover:bg-[#1a1a1a]"
        >
          ⏪ 10s
        </button>
        <button
          onClick={() => skip(10)}
          className="px-3 py-1 rounded-full border border-black/[.08] dark:border-white/[.145] hover:bg-[#f2f2f2] dark:hover:bg-[#1a1a1a]"
        >
          10s ⏩
        </button>
      </div>

      <h1 className="text-lg font-semibold mb-2">{video.title}</h1>
      {video.description && (
        <p className="text-sm text-black/70 dark:text-white/70 whitespace-pre-wrap">
          {video.description}
        </p>
      )}
    </main>
  );
}
