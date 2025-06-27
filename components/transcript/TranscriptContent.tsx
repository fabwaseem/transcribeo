"use client";

import { DownloadOptions } from "@/components/transcript/DownloadOptions";
import { SearchBar } from "@/components/transcript/SearchBar";
import { TranscriptList } from "@/components/transcript/TranscriptList";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { cn, YouTubeIdentifiers } from "@/lib/utils";
import {
  TranscriptGeneration,
  TranscriptResponse,
  TranscriptSegment,
} from "@/types";
import { AlertCircle, Clock, Copy, Loader2, User, Youtube } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export function TranscriptContent() {
  const searchParams = useSearchParams();

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [transcripts, setTranscripts] = useState<TranscriptGeneration[]>([]);
  const [selectedVideoIndex, setSelectedVideoIndex] = useState<number | null>(
    null
  );
  const [editingSegmentId, setEditingSegmentId] = useState<number | null>(null);
  const [editText, setEditText] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();

  const [ids, setIds] = useState<YouTubeIdentifiers>({
    videoId: null,
    playlistId: null,
    channelId: null,
  });

  useEffect(() => {
    const videoId = searchParams.get("v");
    const playlistId = searchParams.get("list");
    const channelId = searchParams.get("c");

    setIds({
      videoId: videoId || null,
      playlistId: playlistId || null,
      channelId: channelId || null,
    });
  }, [searchParams]);

  // Load transcript data
  useEffect(() => {
    // Don't redirect if we're still waiting for URL parameters to be processed
    if (
      ids.videoId === null &&
      ids.playlistId === null &&
      ids.channelId === null
    ) {
      // Check if we actually have URL parameters to process
      const videoId = searchParams.get("v");
      const playlistId = searchParams.get("list");
      const channelId = searchParams.get("c");

      // Only redirect if there are truly no URL parameters
      if (!videoId && !playlistId && !channelId) {
        router.push("/");
        return;
      }
      // If we have URL parameters but ids haven't been set yet, wait
      return;
    }

    const fetchTranscript = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const response = await fetch("/api/transcript", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            videoId: ids.videoId,
            playlistId: ids.playlistId,
            channelId: ids.channelId,
          }),
        });

        const data = (await response.json()) as TranscriptResponse;

        if (!response.ok) {
          throw new Error("Failed to generate transcript");
        }

        setTranscripts(data.data);
        setSelectedVideoIndex(0);

        toast.success("Transcripts generated!");
      } catch (err: unknown) {
        if (err instanceof Error) {
          setError(err.message || "Failed to generate transcript");
          toast.error(err.message || "Failed to generate transcript");
        } else {
          setError("Failed to generate transcript");
          toast.error("Failed to generate transcript");
        }
      } finally {
        setIsLoading(false);
      }
    };

    fetchTranscript();
  }, [ids, router, searchParams]);

  // Handle editing a segment
  const startEditing = (segment: TranscriptSegment) => {
    setEditingSegmentId(segment.id);
    setEditText(segment.text);
  };

  // Save edited segment
  const saveEdit = async () => {
    if (editingSegmentId === null || selectedVideoIndex === null) return;

    const updatedTranscript = transcripts[
      selectedVideoIndex
    ].transcript.custom?.map((segment: TranscriptSegment) =>
      segment.id === editingSegmentId ? { ...segment, text: editText } : segment
    );

    setTranscripts((prev) =>
      prev.map((item, index) =>
        index === selectedVideoIndex
          ? {
              ...item,
              transcript: {
                ...item.transcript,
                custom: updatedTranscript,
              },
            }
          : item
      )
    );
    setEditingSegmentId(null);
    setEditText("");

    toast.success("Changes saved");
  };

  // Cancel editing
  const cancelEdit = () => {
    setEditingSegmentId(null);
    setEditText("");
  };

  // Filter transcript based on search query
  const filteredTranscript =
    selectedVideoIndex !== null
      ? transcripts[selectedVideoIndex].transcript.custom?.filter(
          (segment: TranscriptSegment) =>
            segment.text.toLowerCase().includes(searchQuery.toLowerCase()) ||
            segment.start.toString().includes(searchQuery)
        )
      : [];

  // Play from specific timestamp
  const playFromTimestamp = (startTime: string) => {
    // For a real implementation, you would use the YouTube iframe API
    // This is a simplified example
    console.log("Play from timestamp:", startTime);
  };

  // Copy transcript to clipboard
  const copyToClipboard = () => {
    if (selectedVideoIndex === null) return;

    const content = transcripts[selectedVideoIndex].transcript.custom
      ?.map(
        (segment: TranscriptSegment) => `[${segment.start}] ${segment.text}`
      )
      .join("\n\n");

    navigator.clipboard
      .writeText(content || "")
      .then(() => {
        toast.success("Copied to clipboard");
      })
      .catch((err) => {
        console.error("Failed to copy: ", err);
        toast.error("Copy failed");
      });
  };

  return (
    <div className="container py-6 md:py-8 lg:py-12">
      {isLoading ? (
        <div className="flex min-h-[60vh] flex-col items-center justify-center">
          <Loader2 className="h-12 w-12 animate-spin text-primary" />
          <p className="mt-4 text-lg font-medium">Generating transcripts...</p>
          <p className="mt-2 text-sm text-muted-foreground">
            This may take a few moments
          </p>
        </div>
      ) : error ? (
        <Alert variant="destructive" className="mb-6">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      ) : transcripts.length > 0 ? (
        <div className="grid gap-6 lg:grid-cols-[1fr_350px] w-full">
          {/* Main Content */}
          <div className="space-y-6">
            {/* Video Player */}
            {selectedVideoIndex !== null && (
              <div className="space-y-6">
                <div className="space-y-4">
                  {/* Video Info */}
                  <div className="space-y-2">
                    <h1 className="text-xl font-semibold md:text-2xl">
                      {transcripts[selectedVideoIndex].info.title}
                    </h1>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <User className="h-4 w-4" />
                        <span>
                          {transcripts[selectedVideoIndex].info.author}
                        </span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        <span>
                          {new Date(
                            transcripts[selectedVideoIndex].info.duration * 1000
                          )
                            .toISOString()
                            .substr(11, 8)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Transcript */}
                  <div className="space-y-4">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <h3 className="text-lg font-semibold">Transcript</h3>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={copyToClipboard}
                          className="gap-2"
                        >
                          <Copy className="h-4 w-4" />
                          Copy
                        </Button>
                        <SearchBar
                          searchQuery={searchQuery}
                          onSearchChange={setSearchQuery}
                        />
                      </div>
                    </div>
                    <div className="rounded-lg border bg-card">
                      <TranscriptList
                        segments={filteredTranscript || []}
                        searchQuery={searchQuery}
                        editingSegmentId={editingSegmentId}
                        editText={editText}
                        onEditStart={startEditing}
                        onEditSave={saveEdit}
                        onEditCancel={cancelEdit}
                        onEditTextChange={setEditText}
                        onPlayFromTimestamp={playFromTimestamp}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right Sidebar - Video List */}
          <div className="space-y-4">
            <div className="sticky top-4 space-y-4">
              <DownloadOptions
                transcripts={transcripts}
                selectedIndex={selectedVideoIndex}
              />
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold">Videos</h2>
                <span className="text-sm text-muted-foreground">
                  {transcripts.length} video
                  {transcripts.length !== 1 ? "s" : ""}
                </span>
              </div>
              <Button
                variant="outline"
                className="w-full gap-2"
                onClick={() => router.push("/")}
              >
                <Youtube className="h-4 w-4" />
                Generate More
              </Button>
              <div className="lg:max-h-[calc(100vh-600px)] space-y-2 overflow-y-auto pr-2">
                {transcripts.map((item, index) => (
                  <div
                    key={index}
                    className={cn(
                      "group relative rounded-lg border p-3 transition-all duration-200 hover:bg-muted/50",
                      selectedVideoIndex === index
                        ? "border-primary bg-primary/5"
                        : "border-transparent"
                    )}
                    onClick={() => setSelectedVideoIndex(index)}
                  >
                    <div className="flex items-start gap-3">
                      <div className="relative aspect-video w-32 flex-shrink-0 overflow-hidden rounded-md sm:w-40">
                        <img
                          src={item.info.thumbnail}
                          alt={item.info.title}
                          className="absolute inset-0 h-full w-full object-cover"
                        />
                        <div className="absolute bottom-0 right-0 rounded-tl bg-black/80 px-1 py-0.5 text-xs text-white">
                          {new Date(item.info.duration * 1000)
                            .toISOString()
                            .substr(11, 8)}
                        </div>
                      </div>
                      <div className="flex-1 space-y-1">
                        <h3 className="line-clamp-2 text-sm font-medium">
                          {item.info.title}
                        </h3>
                        <p className="text-xs text-muted-foreground">
                          {item.info.author}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
          <Youtube className="h-12 w-12 text-muted-foreground" />
          <p className="mt-4 text-lg font-medium">No transcripts available</p>
          <p className="mt-2 text-sm text-muted-foreground">
            Add a YouTube URL to generate transcripts
          </p>
        </div>
      )}
    </div>
  );
}
