import { Card, CardContent } from "@/components/ui/card";
import { VideoInfo } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Clock, User, Tag } from "lucide-react";

interface VideoPlayerProps {
  videoId: string;
  videoInfo: VideoInfo;
}

export function VideoPlayer({ videoId, videoInfo }: VideoPlayerProps) {
  if (!videoInfo) return null;

  const formatDuration = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const remainingSeconds = seconds % 60;

    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, "0")}:${remainingSeconds
        .toString()
        .padStart(2, "0")}`;
    }
    return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
  };

  return (
    <Card className="w-full overflow-hidden">
      <CardContent className="p-0">
        <div className="relative w-full pt-[56.25%]">
          <iframe
            src={`https://www.youtube.com/embed/${videoId}?enablejsapi=1`}
            title="YouTube video player"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute top-0 left-0 w-full h-full"
          />
        </div>
        <div className="p-4 space-y-4">
          <div>
            <h2 className="text-lg font-bold line-clamp-2">
              {videoInfo.title}
            </h2>
            <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <User className="h-4 w-4" />
                <span>{videoInfo.author}</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                <span>{formatDuration(videoInfo.lengthSeconds)}</span>
              </div>
            </div>
          </div>

          {videoInfo.tags && videoInfo.tags.length > 0 && (
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Tag className="h-4 w-4" />
                <span>Tags</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {videoInfo.tags.map((tag) => (
                  <Badge key={tag} variant="secondary">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {videoInfo.description && (
            <div className="space-y-2">
              <h3 className="text-sm font-medium">Description</h3>
              <p className="text-sm text-muted-foreground line-clamp-3">
                {videoInfo.description}
              </p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
