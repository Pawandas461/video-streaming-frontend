"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/footer";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

interface VideoRow {
  _id: string;
  title: string;
  description: string;
  status: "processing" | "ready" | "failed";
  errorMessage?: string;
}

const authHeaders = () => ({
  Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
});

export default function UploadPage() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState<File | null>(null);
  
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const [uploading, setUploading] = useState(false);
  const [processingVideoId, setProcessingVideoId] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const pollTimerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    return () => {
      if (pollTimerRef.current) clearInterval(pollTimerRef.current);
    };
  }, []);

  const startPolling = (id: string) => {
    if (pollTimerRef.current) clearInterval(pollTimerRef.current);
    
    pollTimerRef.current = setInterval(async () => {
      try {
        const res = await fetch(`${API_URL}/videos/${id}/status`, { headers: authHeaders() });
        if (!res.ok) return;
        const data = await res.json();
        
        if (data.status !== "processing") {
          if (pollTimerRef.current) clearInterval(pollTimerRef.current);
          setProcessingVideoId(null);
          
          if (data.status === "ready") {
            setSuccessMessage("Video uploaded and processed successfully! It is now ready for playback.");
          } else if (data.status === "failed") {
            setFormError(data.errorMessage || "Processing failed during FFmpeg/HLS conversion.");
          }
        }
      } catch {
        // network error, continue polling
      }
    }, 4000);
  };

  const handleUpload = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setSuccessMessage(null);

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
          startPolling(created._id);
          setSuccessMessage("Upload complete! Now processing (FFmpeg/HLS conversion)...");
        } catch {
          setSuccessMessage("Upload complete!");
        }
        setTitle("");
        setDescription("");
        setFile(null);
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
      setFormError("Network error occurred during upload");
    };

    setUploading(true);
    setUploadProgress(0);
    xhr.send(formData);
  };

  // Prevent accidental navigation while uploading
  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (uploading || processingVideoId) {
        e.preventDefault();
        e.returnValue = "";
      }
    };
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [uploading, processingVideoId]);

  return (
    <div className="min-h-screen flex flex-col bg-surface-deep text-on-surface font-sans">
      <Navbar />

      <main className="flex-1 flex items-center justify-center pt-28 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-2xl bg-surface-container/80 backdrop-blur-xl border border-outline-variant/30 rounded-2xl shadow-2xl overflow-hidden transform transition-all">
          <div className="p-8 sm:p-10">
            <div className="text-center mb-10">
              <span className="material-symbols-outlined text-5xl text-primary mb-4 inline-block">cloud_upload</span>
              <h1 className="text-title-lg font-headline-md tracking-tight text-on-surface mb-2">
                Upload New Video
              </h1>
              <p className="text-body-md text-on-surface-variant max-w-md mx-auto">
                Share your content with the world. We'll automatically encode it for smooth HLS playback.
              </p>
            </div>

            <form onSubmit={handleUpload} className="space-y-6">
              
              {/* Form Status Messages */}
              {formError && (
                <div className="bg-red-500/10 border border-red-500/20 text-red-500 px-4 py-3 rounded-lg flex items-center gap-3 animate-in fade-in slide-in-from-top-2">
                  <span className="material-symbols-outlined">error</span>
                  <p className="text-sm font-medium">{formError}</p>
                </div>
              )}
              
              {successMessage && !formError && (
                <div className="bg-primary/10 border border-primary/20 text-primary px-4 py-3 rounded-lg flex items-center gap-3 animate-in fade-in slide-in-from-top-2">
                  {processingVideoId ? (
                    <span className="material-symbols-outlined animate-spin">sync</span>
                  ) : (
                    <span className="material-symbols-outlined">check_circle</span>
                  )}
                  <p className="text-sm font-medium">{successMessage}</p>
                </div>
              )}

              {/* Title Input */}
              <div>
                <label htmlFor="title" className="block text-label-md font-medium text-on-surface-variant mb-1.5">
                  Video Title
                </label>
                <input
                  id="title"
                  type="text"
                  placeholder="Enter an engaging title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  disabled={uploading || !!processingVideoId}
                  className="w-full px-4 py-3 bg-surface-elevated/50 border border-outline-variant/50 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary focus:outline-none transition-all duration-200 text-on-surface placeholder:text-on-surface-variant/50 disabled:opacity-50"
                />
              </div>

              {/* Description Input */}
              <div>
                <label htmlFor="description" className="block text-label-md font-medium text-on-surface-variant mb-1.5">
                  Description
                </label>
                <textarea
                  id="description"
                  placeholder="Tell viewers about your video..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={4}
                  disabled={uploading || !!processingVideoId}
                  className="w-full px-4 py-3 bg-surface-elevated/50 border border-outline-variant/50 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary focus:outline-none transition-all duration-200 text-on-surface placeholder:text-on-surface-variant/50 resize-none disabled:opacity-50"
                />
              </div>

              {/* File Upload Area */}
              <div>
                <label className="block text-label-md font-medium text-on-surface-variant mb-1.5">
                  Video File
                </label>
                <div className={`mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-dashed rounded-xl transition-colors duration-200 ${file ? 'border-primary bg-primary/5' : 'border-outline-variant/50 hover:border-primary/50 bg-surface-elevated/30'}`}>
                  <div className="space-y-2 text-center">
                    <span className={`material-symbols-outlined text-4xl ${file ? 'text-primary' : 'text-on-surface-variant/50'}`}>
                      {file ? 'video_file' : 'upload_file'}
                    </span>
                    <div className="flex text-sm justify-center text-on-surface-variant">
                      <label
                        htmlFor="file-upload"
                        className={`relative cursor-pointer rounded-md font-semibold text-primary focus-within:outline-none focus-within:ring-2 focus-within:ring-primary hover:opacity-80 transition-opacity ${uploading || processingVideoId ? 'pointer-events-none opacity-50' : ''}`}
                      >
                        <span>{file ? 'Change file' : 'Upload a file'}</span>
                        <input
                          id="file-upload"
                          name="file-upload"
                          type="file"
                          accept="video/mp4,video/quicktime,video/webm,video/x-matroska"
                          className="sr-only"
                          onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                          disabled={uploading || !!processingVideoId}
                        />
                      </label>
                      <p className="pl-1">{file ? 'or drag and drop' : 'or drag and drop'}</p>
                    </div>
                    <p className="text-xs text-on-surface-variant/70">
                      {file ? file.name : 'MP4, WebM, MOV up to 2GB'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Progress Bar */}
              {uploadProgress !== null && (
                <div className="space-y-2">
                  <div className="flex justify-between text-label-sm font-medium">
                    <span className="text-on-surface">Uploading...</span>
                    <span className="text-primary">{uploadProgress}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-surface-elevated overflow-hidden border border-outline-variant/20">
                    <div
                      className="h-full bg-primary transition-all duration-300 ease-out relative"
                      style={{ width: `${uploadProgress}%` }}
                    >
                    </div>
                  </div>
                </div>
              )}

              {/* Submit Button */}
              <div className="pt-4">
                <button
                  type="submit"
                  disabled={uploading || !!processingVideoId}
                  className="w-full flex items-center justify-center gap-2 bg-primary text-surface-deep font-title-sm text-title-sm py-3.5 px-6 rounded-xl hover:opacity-90 active:scale-[0.98] transition-all duration-200 disabled:opacity-50 disabled:pointer-events-none shadow-lg shadow-primary/20"
                >
                  {uploading ? (
                    <>
                      <span className="material-symbols-outlined animate-spin text-[20px]">sync</span>
                      Uploading...
                    </>
                  ) : processingVideoId ? (
                    <>
                      <span className="material-symbols-outlined animate-spin text-[20px]">movie_edit</span>
                      Processing Video...
                    </>
                  ) : (
                    <>
                      <span className="material-symbols-outlined text-[20px]">upload</span>
                      Upload to AetherStream
                    </>
                  )}
                </button>
              </div>

            </form>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
