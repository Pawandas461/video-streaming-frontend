"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { useParams } from "next/navigation";
import Hls from "hls.js";
import { useAuthModal } from "@/context/AuthModalContext";
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Settings,
  Maximize,
  Minimize,
  Download,
  Loader2,
  RotateCcw,
  RotateCw,
  ChevronRight,
  ChevronLeft,
  Check
} from "lucide-react";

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

const PLAYBACK_RATES = [0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75, 2, 2.5];
const SKIP_DURATIONS = [5, 10, 15, 20, 30];

export default function WatchPage() {
  const params = useParams<{ id: string }>();
  const { isLoggedIn, openModal } = useAuthModal();

  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const hlsRef = useRef<Hls | null>(null);

  const [video, setVideo] = useState<VideoDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [levels, setLevels] = useState<{ index: number; label: string }[]>([]);
  const [currentLevel, setCurrentLevel] = useState(-1); // -1 = Auto
  const [playbackRate, setPlaybackRate] = useState(1);

  // --- New Player UI States ---
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [progress, setProgress] = useState(0);
  const [bufferedProgress, setBufferedProgress] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [isBuffering, setIsBuffering] = useState(false);
  
  const [skipDuration, setSkipDuration] = useState(10);
  const [showSettings, setShowSettings] = useState(false);
  const [activeSettingsMenu, setActiveSettingsMenu] = useState<"main" | "speed" | "quality" | "skip">("main");
  const [skipOverlay, setSkipOverlay] = useState<{ id: number; side: "left" | "right"; text: string } | null>(null);

  const controlsTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const skipOverlayTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const lastPointerDownRef = useRef<{ time: number; side: "left" | "right" } | null>(null);
  const settingsMenuRef = useRef<HTMLDivElement>(null);

  // Load saved preferences
  useEffect(() => {
    const savedSkip = localStorage.getItem("player_skip_duration");
    if (savedSkip) setSkipDuration(Number(savedSkip));
  }, []);

  // Fetch Video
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

  // Init HLS
  useEffect(() => {
    if (!video || video.status !== "ready" || !video.masterPlaylistUrl || !isLoggedIn) {
      return;
    }
    const videoEl = videoRef.current;
    if (!videoEl) return;

    if (Hls.isSupported()) {
      const hls = new Hls({ capLevelToPlayerSize: true });
      hlsRef.current = hls;
      hls.loadSource(video.masterPlaylistUrl);
      hls.attachMedia(videoEl);

      hls.on(Hls.Events.MANIFEST_PARSED, (_evt, data) => {
        setLevels(
          data.levels.map((lvl, index) => ({
            index,
            label: `${lvl.height}p`,
          }))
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
        }))
      );
    } else {
      setError("HLS playback is not supported in this browser.");
    }
  }, [video, isLoggedIn]);

  // Video Events
  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    const handleTimeUpdate = () => {
      setCurrentTime(videoEl.currentTime);
      setProgress((videoEl.currentTime / (videoEl.duration || 1)) * 100);
    };
    const handleDurationChange = () => setDuration(videoEl.duration);
    const handleVolumeChange = () => {
      setVolume(videoEl.volume);
      setIsMuted(videoEl.muted);
    };
    const handleWaiting = () => setIsBuffering(true);
    const handlePlaying = () => setIsBuffering(false);
    const handleProgress = () => {
      if (videoEl.buffered.length > 0) {
        setBufferedProgress((videoEl.buffered.end(videoEl.buffered.length - 1) / (videoEl.duration || 1)) * 100);
      }
    };

    videoEl.addEventListener("play", handlePlay);
    videoEl.addEventListener("pause", handlePause);
    videoEl.addEventListener("timeupdate", handleTimeUpdate);
    videoEl.addEventListener("durationchange", handleDurationChange);
    videoEl.addEventListener("volumechange", handleVolumeChange);
    videoEl.addEventListener("waiting", handleWaiting);
    videoEl.addEventListener("playing", handlePlaying);
    videoEl.addEventListener("progress", handleProgress);

    return () => {
      videoEl.removeEventListener("play", handlePlay);
      videoEl.removeEventListener("pause", handlePause);
      videoEl.removeEventListener("timeupdate", handleTimeUpdate);
      videoEl.removeEventListener("durationchange", handleDurationChange);
      videoEl.removeEventListener("volumechange", handleVolumeChange);
      videoEl.removeEventListener("waiting", handleWaiting);
      videoEl.removeEventListener("playing", handlePlaying);
      videoEl.removeEventListener("progress", handleProgress);
    };
  }, [video, isLoggedIn]);

  // Controls auto-hide
  const handleMouseMove = useCallback(() => {
    setShowControls(true);
    if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
    controlsTimeoutRef.current = setTimeout(() => {
      if (isPlaying) {
        setShowControls(false);
      }
    }, 3000);
  }, [isPlaying]);

  const handleMouseLeave = useCallback(() => {
    if (isPlaying) {
      setShowControls(false);
    }
  }, [isPlaying]);

  useEffect(() => {
    const container = containerRef.current;
    if (container) {
      container.addEventListener("mousemove", handleMouseMove);
      container.addEventListener("mouseleave", handleMouseLeave);
      // For mobile: tapping the video shows controls
      container.addEventListener("touchstart", handleMouseMove, { passive: true });
      return () => {
        container.removeEventListener("mousemove", handleMouseMove);
        container.removeEventListener("mouseleave", handleMouseLeave);
        container.removeEventListener("touchstart", handleMouseMove);
      };
    }
  }, [handleMouseMove, handleMouseLeave]);

  // Click outside and Escape key to close settings
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent | TouchEvent) => {
      if (settingsMenuRef.current && !settingsMenuRef.current.contains(e.target as Node)) {
        setShowSettings(false);
      }
    };

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowSettings(false);
    };

    if (showSettings) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("touchstart", handleClickOutside);
      window.addEventListener("keydown", handleEscape);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
      window.removeEventListener("keydown", handleEscape);
    };
  }, [showSettings]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (document.activeElement?.tagName === "INPUT" || document.activeElement?.tagName === "TEXTAREA") return;
      
      switch (e.key.toLowerCase()) {
        case " ":
        case "k":
          e.preventDefault();
          togglePlay();
          break;
        case "f":
          e.preventDefault();
          toggleFullscreen();
          break;
        case "m":
          e.preventDefault();
          toggleMute();
          break;
        case "arrowleft":
          e.preventDefault();
          if (videoRef.current) videoRef.current.currentTime = Math.max(0, videoRef.current.currentTime - skipDuration);
          break;
        case "arrowright":
          e.preventDefault();
          if (videoRef.current) videoRef.current.currentTime = Math.min(duration, videoRef.current.currentTime + skipDuration);
          break;
        case "arrowup":
          e.preventDefault();
          if (videoRef.current) videoRef.current.volume = Math.min(1, videoRef.current.volume + 0.1);
          break;
        case "arrowdown":
          e.preventDefault();
          if (videoRef.current) videoRef.current.volume = Math.max(0, videoRef.current.volume - 0.1);
          break;
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isPlaying, skipDuration, duration]);

  // Actions
  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) videoRef.current.pause();
      else videoRef.current.play();
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = (Number(e.target.value) / 100) * duration;
    if (videoRef.current) videoRef.current.currentTime = newTime;
    setProgress(Number(e.target.value));
  };

  const toggleMute = () => {
    if (videoRef.current) videoRef.current.muted = !isMuted;
  };

  const handleVolumeChangeUI = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = Number(e.target.value);
    if (videoRef.current) {
      videoRef.current.volume = newVolume;
      if (newVolume > 0 && isMuted) videoRef.current.muted = false;
    }
  };

  const toggleFullscreen = async () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      await containerRef.current.requestFullscreen().catch(err => console.error(err));
      setIsFullscreen(true);
    } else {
      await document.exitFullscreen().catch(err => console.error(err));
      setIsFullscreen(false);
    }
  };

  const handleQualityChange = (index: number) => {
    setCurrentLevel(index);
    if (hlsRef.current) {
      hlsRef.current.currentLevel = index;
    }
    // Don't close immediately, allows verifying selection. The click-outside handles closing.
  };

  const handlePlaybackRateChange = (rate: number) => {
    setPlaybackRate(rate);
    if (videoRef.current) {
      videoRef.current.playbackRate = rate;
    }
  };

  const handleSkipDurationChange = (dur: number) => {
    setSkipDuration(dur);
    localStorage.setItem("player_skip_duration", dur.toString());
  };

  // Skip Logic
  const handlePointerDown = (e: React.PointerEvent, side: "left" | "right") => {
    // Only accept primary pointer clicks
    if (e.pointerType === "mouse" && e.button !== 0) return;

    const now = Date.now();
    const last = lastPointerDownRef.current;

    // Detect double tap/click
    if (last && last.side === side && now - last.time < 300) {
      // Execute Skip exactly once for this double tap
      if (videoRef.current) {
        if (side === "left") {
          videoRef.current.currentTime = Math.max(0, videoRef.current.currentTime - skipDuration);
        } else {
          videoRef.current.currentTime = Math.min(duration, videoRef.current.currentTime + skipDuration);
        }
        
        setSkipOverlay({
          id: now, // Unique ID forces re-animation if triggered multiple times
          side,
          text: side === "left" ? `${skipDuration}s <<` : `>> ${skipDuration}s`
        });

        if (skipOverlayTimeoutRef.current) clearTimeout(skipOverlayTimeoutRef.current);
        skipOverlayTimeoutRef.current = setTimeout(() => {
          setSkipOverlay(null);
        }, 600); // Wait for animation to finish
      }
      
      // Reset so immediate 3rd click doesn't trigger another double tap logic
      lastPointerDownRef.current = null;
    } else {
      lastPointerDownRef.current = { time: now, side };
    }
  };

  const formatTime = (time: number) => {
    if (isNaN(time) || !isFinite(time)) return "00:00";
    const min = Math.floor(time / 60);
    const sec = Math.floor(time % 60);
    return `${min.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
  };

  const handleDownload = () => {
    if (video?.masterPlaylistUrl) {
      const a = document.createElement("a");
      a.href = video.masterPlaylistUrl;
      a.download = `${video.title}.m3u8`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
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
    <main className="min-h-screen px-6 py-8 max-w-4xl mx-auto">
      {/* Custom CSS for Skip Animation */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes skipFade {
          0% { opacity: 0; transform: scale(0.9) translateY(-50%); }
          15% { opacity: 1; transform: scale(1.1) translateY(-50%); }
          85% { opacity: 1; transform: scale(1) translateY(-50%); }
          100% { opacity: 0; transform: scale(0.9) translateY(-50%); }
        }
        .animate-skip {
          animation: skipFade 0.6s ease-out forwards;
        }
      `}} />
      
      <div 
        ref={containerRef} 
        className="relative w-full aspect-video bg-black rounded-lg overflow-hidden flex justify-center items-center group font-sans outline-none select-none mb-4"
      >
        <video
          ref={videoRef}
          className="w-full h-full object-contain cursor-pointer"
          onClick={togglePlay}
          playsInline
        />

        {/* Buffering Indicator */}
        {isBuffering && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <Loader2 className="w-12 h-12 text-white animate-spin opacity-80" />
          </div>
        )}

        {/* Error Overlay */}
        {error && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 text-white z-50">
            <p className="text-red-500 mb-4">{error}</p>
            <button 
              onClick={retryPlayback} 
              className="px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition"
            >
              Retry Playback
            </button>
          </div>
        )}

        {/* Skip Areas */}
        {/* Using touch-none prevents native browser zooming on double tap on mobile */}
        <div 
          className="absolute left-0 top-0 bottom-16 w-1/3 z-10 cursor-pointer touch-none"
          onPointerDown={(e) => handlePointerDown(e, "left")}
        />
        <div 
          className="absolute right-0 top-0 bottom-16 w-1/3 z-10 cursor-pointer touch-none"
          onPointerDown={(e) => handlePointerDown(e, "right")}
        />

        {/* Skip Overlay Animations */}
        {skipOverlay && (
          <div 
            key={skipOverlay.id} 
            className={`absolute top-1/2 flex flex-col items-center pointer-events-none animate-skip ${skipOverlay.side === 'left' ? 'left-1/4' : 'right-1/4'}`}
          >
            <div className="bg-black/60 backdrop-blur-sm rounded-full p-4 flex flex-col items-center shadow-lg">
              {skipOverlay.side === 'left' ? <RotateCcw className="w-8 h-8 text-white mb-1" /> : <RotateCw className="w-8 h-8 text-white mb-1" />}
              <span className="text-white font-bold tracking-wider">{skipOverlay.text}</span>
            </div>
          </div>
        )}

        {/* Controls */}
        <div className={`absolute bottom-0 left-0 right-0 px-4 py-4 bg-gradient-to-t from-black/90 via-black/50 to-transparent transition-opacity duration-300 z-20 ${showControls ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
          
          {/* Progress Bar */}
          <div className="relative w-full h-1.5 bg-white/30 rounded-full mb-4 cursor-pointer group-hover/progress">
            <div 
              className="absolute top-0 left-0 h-full bg-white/50 rounded-full pointer-events-none" 
              style={{ width: `${bufferedProgress}%` }} 
            />
            <input
              type="range"
              min="0"
              max="100"
              step="0.1"
              value={progress || 0}
              onChange={handleSeek}
              className="absolute top-0 left-0 w-full h-full opacity-0 cursor-pointer z-10"
            />
            <div 
              className="absolute top-0 left-0 h-full bg-[#ff0000] rounded-full pointer-events-none transition-all duration-75" 
              style={{ width: `${progress || 0}%` }}
            >
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3.5 h-3.5 bg-[#ff0000] rounded-full shadow scale-0 group-hover/progress:scale-100 transition-transform" />
            </div>
          </div>

          <div className="flex items-center justify-between text-white">
            <div className="flex items-center gap-5">
              <button onClick={togglePlay} className="hover:text-white/80 active:scale-95 transition-transform">
                {isPlaying ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current" />}
              </button>

              <div className="flex items-center gap-2 group/volume">
                <button onClick={toggleMute} className="hover:text-white/80 active:scale-95 transition-transform">
                  {isMuted || volume === 0 ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                </button>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={isMuted ? 0 : volume}
                  onChange={handleVolumeChangeUI}
                  className="w-0 opacity-0 group-hover/volume:w-20 group-hover/volume:opacity-100 transition-all duration-300 h-1 cursor-pointer accent-white"
                />
              </div>

              <div className="text-sm font-medium tracking-wide opacity-90 select-text">
                {formatTime(currentTime)} <span className="opacity-50 mx-1">/</span> {formatTime(duration)}
              </div>
            </div>

            <div className="flex items-center gap-3 relative">
              <button onClick={handleDownload} title="Download Video" className="p-2 rounded-full hover:bg-white/10 active:scale-95 transition-all">
                <Download className="w-5 h-5" />
              </button>
              
              {/* Settings Gear & Menu */}
              <div className="relative" ref={settingsMenuRef}>
                <button 
                  onClick={() => { setShowSettings(!showSettings); setActiveSettingsMenu("main"); }} 
                  className={`p-2 rounded-full shadow-sm active:scale-95 transition-all duration-300 ${showSettings ? 'rotate-90 bg-black/80 text-white' : 'bg-transparent hover:bg-black/50 text-white/90 hover:text-white'}`}
                >
                  <Settings className="w-5 h-5" />
                </button>
                
                {showSettings && (
                  <div className="absolute bottom-full right-0 mb-4 bg-[#1e1e1e]/95 backdrop-blur-md border border-white/10 rounded-xl p-2 w-64 shadow-2xl text-sm z-50 transform origin-bottom-right transition-all animate-in fade-in zoom-in-95 duration-200">
                    {activeSettingsMenu === "main" && (
                      <div className="flex flex-col gap-1">
                        <button onClick={() => setActiveSettingsMenu("quality")} className="flex justify-between items-center w-full p-2.5 hover:bg-white/10 active:bg-white/20 rounded-lg text-left transition-colors">
                          <span className="font-medium">Quality</span>
                          <div className="flex items-center gap-1 text-white/60">
                            <span>{currentLevel === -1 ? "Auto" : levels.find(l => l.index === currentLevel)?.label}</span>
                            <ChevronRight className="w-4 h-4" />
                          </div>
                        </button>
                        <button onClick={() => setActiveSettingsMenu("speed")} className="flex justify-between items-center w-full p-2.5 hover:bg-white/10 active:bg-white/20 rounded-lg text-left transition-colors">
                          <span className="font-medium">Playback speed</span>
                          <div className="flex items-center gap-1 text-white/60">
                            <span>{playbackRate === 1 ? 'Normal' : `${playbackRate}x`}</span>
                            <ChevronRight className="w-4 h-4" />
                          </div>
                        </button>
                        <button onClick={() => setActiveSettingsMenu("skip")} className="flex justify-between items-center w-full p-2.5 hover:bg-white/10 active:bg-white/20 rounded-lg text-left transition-colors">
                          <span className="font-medium">Double-tap to seek</span>
                          <div className="flex items-center gap-1 text-white/60">
                            <span>{skipDuration}s</span>
                            <ChevronRight className="w-4 h-4" />
                          </div>
                        </button>
                      </div>
                    )}

                    {activeSettingsMenu === "quality" && (
                      <div className="flex flex-col gap-1 max-h-64 overflow-y-auto custom-scrollbar">
                        <button onClick={() => setActiveSettingsMenu("main")} className="flex items-center gap-2 w-full p-2.5 hover:bg-white/10 active:bg-white/20 rounded-lg font-semibold border-b border-white/10 mb-1 transition-colors">
                          <ChevronLeft className="w-5 h-5" /> Quality
                        </button>
                        <button onClick={() => handleQualityChange(-1)} className="flex items-center justify-between w-full p-2.5 hover:bg-white/10 active:bg-white/20 rounded-lg text-left transition-colors">
                          <span>Auto</span>
                          {currentLevel === -1 && <Check className="w-4 h-4 text-white" />}
                        </button>
                        {levels.map((lvl) => (
                          <button 
                            key={lvl.index} 
                            onClick={() => handleQualityChange(lvl.index)} 
                            className="flex items-center justify-between w-full p-2.5 hover:bg-white/10 active:bg-white/20 rounded-lg text-left transition-colors"
                          >
                            <span>{lvl.label}</span>
                            {currentLevel === lvl.index && <Check className="w-4 h-4 text-white" />}
                          </button>
                        ))}
                      </div>
                    )}

                    {activeSettingsMenu === "speed" && (
                      <div className="flex flex-col gap-1 max-h-64 overflow-y-auto custom-scrollbar">
                        <button onClick={() => setActiveSettingsMenu("main")} className="flex items-center gap-2 w-full p-2.5 hover:bg-white/10 active:bg-white/20 rounded-lg font-semibold border-b border-white/10 mb-1 transition-colors">
                          <ChevronLeft className="w-5 h-5" /> Playback speed
                        </button>
                        {PLAYBACK_RATES.map((rate) => (
                          <button 
                            key={rate} 
                            onClick={() => handlePlaybackRateChange(rate)} 
                            className="flex items-center justify-between w-full p-2.5 hover:bg-white/10 active:bg-white/20 rounded-lg text-left transition-colors"
                          >
                            <span>{rate === 1 ? 'Normal' : `${rate}x`}</span>
                            {playbackRate === rate && <Check className="w-4 h-4 text-white" />}
                          </button>
                        ))}
                      </div>
                    )}

                    {activeSettingsMenu === "skip" && (
                      <div className="flex flex-col gap-1 max-h-64 overflow-y-auto custom-scrollbar">
                        <button onClick={() => setActiveSettingsMenu("main")} className="flex items-center gap-2 w-full p-2.5 hover:bg-white/10 active:bg-white/20 rounded-lg font-semibold border-b border-white/10 mb-1 transition-colors">
                          <ChevronLeft className="w-5 h-5" /> Double-tap to seek
                        </button>
                        {SKIP_DURATIONS.map((dur) => (
                          <button 
                            key={dur} 
                            onClick={() => handleSkipDurationChange(dur)} 
                            className="flex items-center justify-between w-full p-2.5 hover:bg-white/10 active:bg-white/20 rounded-lg text-left transition-colors"
                          >
                            <span>{dur} seconds</span>
                            {skipDuration === dur && <Check className="w-4 h-4 text-white" />}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>

              <button onClick={toggleFullscreen} className="p-2 rounded-full hover:bg-white/10 active:scale-95 transition-all">
                {isFullscreen ? <Minimize className="w-5 h-5" /> : <Maximize className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      <h1 className="text-xl font-bold mb-2 text-black dark:text-white">{video.title}</h1>
      {video.description && (
        <p className="text-sm text-black/70 dark:text-white/70 whitespace-pre-wrap mt-2 bg-black/5 dark:bg-white/5 p-4 rounded-lg">
          {video.description}
        </p>
      )}
    </main>
  );
}
