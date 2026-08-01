'use client';

interface VideoPlayerCanvasProps {
    poster: string;
    attachVideoRef: (node: HTMLVideoElement | null) => void;
    onTimeUpdate: () => void;
    onLoadedMetadata: () => void;
    onPlay: () => void;
    onPause: () => void;
}

export function VideoPlayerCanvas(props: VideoPlayerCanvasProps) {
    const { poster, attachVideoRef, onTimeUpdate, onLoadedMetadata, onPlay, onPause } = props;
    return (
        <video
            ref={attachVideoRef}
            poster={poster}
            className="w-full aspect-video bg-surface-deep rounded-t-xl border border-outline-variant/30"
            onTimeUpdate={onTimeUpdate}
            onLoadedMetadata={onLoadedMetadata}
            onPlay={onPlay}
            onPause={onPause}
            controls={false}
        />
    );
}
