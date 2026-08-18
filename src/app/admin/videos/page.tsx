"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

type VideoStatus = "processing" | "ready" | "failed";

interface Rendition {
  label: string;
  playlistUrl: string;
  width: number;
  height: number;
}

interface VideoRow {
  _id: string;
  title: string;
  description: string;
  status: VideoStatus;
  thumbnailUrl?: string;
  masterPlaylistUrl?: string;
  renditions: Rendition[];
  errorMessage?: string;
  createdAt: string;
}

const authHeaders = () => ({
  Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
});

export default function AdminVideosPage() {
  const [videos, setVideos] = useState<VideoRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const [uploading, setUploading] = useState(false);
  const [processingVideoId, setProcessingVideoId] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const pollTimers = useRef<Record<string, ReturnType<typeof setInterval>>>({});

  const fetchVideos = useCallback(async () => {
    setError(null);
    try {
      const res = await fetch(`${API_URL}/videos/admin/all`, { headers: authHeaders() });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to load videos");
      setVideos(data);
      return data as VideoRow[];
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load videos");
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchVideos();
    return () => {
      Object.values(pollTimers.current).forEach(clearInterval);
    };
  }, [fetchVideos]);

  useEffect(() => {
    videos
      .filter((v) => v.status === "processing")
      .forEach((v) => startPolling(v._id));

    if (processingVideoId) {
      const uploadedVideo = videos.find((v) => v._id === processingVideoId);
      if (uploadedVideo && uploadedVideo.status !== "processing") {
        setProcessingVideoId(null);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [videos]);

  const startPolling = (id: string) => {
    if (pollTimers.current[id]) return;
    pollTimers.current[id] = setInterval(async () => {
      try {
        const res = await fetch(`${API_URL}/videos/${id}/status`, { headers: authHeaders() });
        if (!res.ok) return;
        const data = await res.json();
        if (data.status !== "processing") {
          clearInterval(pollTimers.current[id]);
          delete pollTimers.current[id];
          fetchVideos();
        }
      } catch {
        // transient network error (e.g. backend restarting) - keep polling
      }
    }, 4000);
  };

  const handleUpload = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!title.trim()) {
      setFormError("Title is required");
      return;
    }
    if (!file) {
      setFormError("Please choose a video file");
      return;
    }

    const formData = new FormData();
    formData.append("title", title.trim());
    formData.append("description", description.trim());
    formData.append("file", file);

    const xhr = new XMLHttpRequest();
    xhr.open("POST", `${API_URL}/videos`);
    xhr.setRequestHeader("Authorization", `Bearer ${localStorage.getItem("accessToken")}`);

    xhr.upload.onprogress = (evt) => {
      if (evt.lengthComputable) {
        setUploadProgress(Math.round((evt.loaded / evt.total) * 100));
      }
    };

    xhr.onload = () => {
      setUploading(false);
      setUploadProgress(null);
      if (xhr.status >= 200 && xhr.status < 300) {
        try {
          const created = JSON.parse(xhr.responseText) as VideoRow;
          setProcessingVideoId(created._id);
        } catch {
          // ignore parse failure, table polling will still pick up the new row
        }
        setTitle("");
        setDescription("");
        setFile(null);
        fetchVideos();
      } else {
        try {
          const data = JSON.parse(xhr.responseText);
          setFormError(data.message || "Upload failed");
        } catch {
          setFormError("Upload failed");
        }
      }
    };

    xhr.onerror = () => {
      setUploading(false);
      setUploadProgress(null);
      setFormError("Upload failed");
    };

    setUploading(true);
    setUploadProgress(0);
    xhr.send(formData);
  };

  const deleteVideo = async (video: VideoRow) => {
    if (!window.confirm(`Delete "${video.title}"? This cannot be undone.`)) return;
    const res = await fetch(`${API_URL}/videos/${video._id}`, {
      method: "DELETE",
      headers: authHeaders(),
    });
    if (res.ok) {
      fetchVideos();
    } else {
      const data = await res.json();
      setError(data.message || "Failed to delete video");
    }
  };

  const statusBadge = (status: VideoStatus) => {
    const styles: Record<VideoStatus, string> = {
      processing: "bg-yellow-500/20 text-yellow-600 dark:text-yellow-400",
      ready: "bg-green-500/20 text-green-600 dark:text-green-400",
      failed: "bg-red-500/20 text-red-600 dark:text-red-400",
    };
    return (
      <span className={`px-2 py-0.5 rounded-full text-xs capitalize ${styles[status]}`}>
        {status}
      </span>
    );
  };

  return (
    <div>
      <section className="mb-8 max-w-lg">
        <h2 className="font-title-lg text-title-lg text-on-surface mb-3">Upload New Video</h2>
        <form onSubmit={handleUpload} className="flex flex-col gap-3">
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="px-3 py-2 rounded border border-outline-variant/30 bg-surface-container text-on-surface placeholder:text-on-surface-variant text-sm focus:outline-none focus:border-primary"
            disabled={uploading}
          />
          <textarea
            placeholder="Description (optional)"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="px-3 py-2 rounded border border-outline-variant/30 bg-surface-container text-on-surface placeholder:text-on-surface-variant text-sm focus:outline-none focus:border-primary"
            rows={3}
            disabled={uploading}
          />
          <input
            type="file"
            accept="video/mp4,video/quicktime,video/webm,video/x-matroska"
            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
            className="text-sm text-on-surface-variant"
            disabled={uploading}
          />
          {uploadProgress !== null && (
            <div className="w-full h-2 rounded bg-surface-elevated overflow-hidden">
              <div
                className="h-full bg-primary transition-all"
                style={{ width: `${uploadProgress}%` }}
              />
            </div>
          )}
          {formError && <p className="text-red-500 text-sm">{formError}</p>}
          <button
            type="submit"
            disabled={uploading || !!processingVideoId}
            className="px-4 py-2 rounded-full bg-primary text-on-primary text-sm font-medium hover:opacity-90 transition-opacity disabled:opacity-50"
          >
            {uploading
              ? `Uploading... ${uploadProgress ?? 0}%`
              : processingVideoId
                ? "Processing video..."
                : "Upload Video"}
          </button>
        </form>
      </section>

      <section>
        <h2 className="font-title-lg text-title-lg text-on-surface mb-3">Videos</h2>
        {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
        {loading ? (
          <p className="text-sm text-on-surface-variant">Loading videos...</p>
        ) : (
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="text-left border-b border-outline-variant/30 text-on-surface-variant">
                <th className="py-2 pr-4">Thumbnail</th>
                <th className="py-2 pr-4">Title</th>
                <th className="py-2 pr-4">Status</th>
                <th className="py-2 pr-4">Qualities</th>
                <th className="py-2 pr-4">Created</th>
                <th className="py-2 pr-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {videos.map((video) => (
                <tr
                  key={video._id}
                  className="border-b border-outline-variant/20"
                >
                  <td className="py-2 pr-4">
                    {video.thumbnailUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={video.thumbnailUrl}
                        alt={video.title}
                        className="w-24 h-14 object-cover rounded"
                      />
                    ) : (
                      <div className="w-24 h-14 rounded bg-surface-elevated" />
                    )}
                  </td>
                  <td className="py-2 pr-4">
                    {video.title}
                    {video.status === "failed" && video.errorMessage && (
                      <p className="text-xs text-red-500 mt-1">{video.errorMessage}</p>
                    )}
                  </td>
                  <td className="py-2 pr-4">{statusBadge(video.status)}</td>
                  <td className="py-2 pr-4">
                    {video.renditions?.length
                      ? video.renditions.map((r) => r.label).join(", ")
                      : "-"}
                  </td>
                  <td className="py-2 pr-4">
                    {new Date(video.createdAt).toLocaleDateString()}
                  </td>
                  <td className="py-2 pr-4">
                    <button
                      onClick={() => deleteVideo(video)}
                      className="px-3 py-1 rounded-full bg-red-600 text-white hover:bg-red-700 text-xs"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
}
