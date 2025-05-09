import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { TranscriptSegment } from "@/types";
import { Edit, Pause, Play, Save, Search, X } from "lucide-react";

interface TranscriptListProps {
  segments: TranscriptSegment[];
  searchQuery: string;
  editingSegmentId: number | null;
  editText: string;
  onEditStart: (segment: TranscriptSegment) => void;
  onEditSave: () => void;
  onEditCancel: () => void;
  onEditTextChange: (text: string) => void;
  onPlayFromTimestamp: (startTime: string) => void;
  currentTime?: number;
}

const formatTime = (seconds: number) => {
  const date = new Date(seconds * 1000);
  return date.toISOString().substr(11, 8);
};

export function TranscriptList({
  segments,
  searchQuery,
  editingSegmentId,
  editText,
  onEditStart,
  onEditSave,
  onEditCancel,
  onEditTextChange,
  onPlayFromTimestamp,
  currentTime = 0,
}: TranscriptListProps) {
  const filteredSegments = segments.filter(
    (segment) =>
      segment.text.toLowerCase().includes(searchQuery.toLowerCase()) ||
      segment.start.toString().includes(searchQuery)
  );

  return (
    <Card className="flex flex-col w-full h-[600px] lg:h-[calc(100vh-300px)] min-h-[400px]">
      {/* Transcript Content */}
      <div className="flex-1 overflow-y-auto p-2 sm:p-4 space-y-2 sm:space-y-4">
        {filteredSegments.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <Search className="h-6 w-6 sm:h-8 sm:w-8 text-muted-foreground mb-2" />
            <p className="text-base sm:text-lg font-medium">No results found</p>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Try adjusting your search query
            </p>
          </div>
        ) : (
          filteredSegments.map((segment) => {
            const isActive =
              currentTime >= segment.start && currentTime <= segment.end;
            const isEditing = editingSegmentId === segment.id;

            return (
              <div
                key={segment.id}
                id={`segment-${segment.id}`}
                className={cn(
                  "group relative rounded-lg transition-all duration-200",
                  isActive
                    ? "bg-primary/5 border-primary/20"
                    : "hover:bg-muted/50 border-transparent",
                  "border p-2 sm:p-4"
                )}
              >
                {/* Segment Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-2 mb-1 sm:mb-2">
                  <div className="flex items-center gap-1 sm:gap-2">
                    <Button
                      size="icon"
                      variant="ghost"
                      className={cn(
                        "h-7 w-7 sm:h-8 sm:w-8",
                        isActive && "text-primary"
                      )}
                      onClick={() =>
                        onPlayFromTimestamp(segment.start.toString())
                      }
                    >
                      {isActive ? (
                        <Pause className="h-3 w-3 sm:h-4 sm:w-4" />
                      ) : (
                        <Play className="h-3 w-3 sm:h-4 sm:w-4" />
                      )}
                    </Button>
                    <div className="flex items-center gap-1 sm:gap-2">
                      <Badge
                        variant="outline"
                        className="font-mono text-xs sm:text-sm"
                      >
                        {formatTime(segment.start)}
                      </Badge>
                      <span className="text-muted-foreground text-xs sm:text-sm">
                        →
                      </span>
                      <Badge
                        variant="outline"
                        className="font-mono text-xs sm:text-sm"
                      >
                        {formatTime(segment.end)}
                      </Badge>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    {isEditing ? (
                      <>
                        <Button
                          size="icon"
                          variant="ghost"
                          className="h-7 w-7 sm:h-8 sm:w-8"
                          onClick={onEditSave}
                        >
                          <Save className="h-3 w-3 sm:h-4 sm:w-4" />
                        </Button>
                        <Button
                          size="icon"
                          variant="ghost"
                          className="h-7 w-7 sm:h-8 sm:w-8"
                          onClick={onEditCancel}
                        >
                          <X className="h-3 w-3 sm:h-4 sm:w-4" />
                        </Button>
                      </>
                    ) : (
                      <Button
                        size="icon"
                        variant="ghost"
                        className="h-7 w-7 sm:h-8 sm:w-8"
                        onClick={() => onEditStart(segment)}
                      >
                        <Edit className="h-3 w-3 sm:h-4 sm:w-4" />
                      </Button>
                    )}
                  </div>
                </div>

                {/* Segment Content */}
                {isEditing ? (
                  <textarea
                    value={editText}
                    onChange={(e) => onEditTextChange(e.target.value)}
                    className="w-full min-h-[60px] sm:min-h-[80px] p-2 border rounded-md bg-background text-sm sm:text-base"
                    autoFocus
                  />
                ) : (
                  <div className="space-y-1 sm:space-y-2">
                    <p className="text-xs sm:text-sm leading-relaxed">
                      {searchQuery &&
                      segment.text
                        .toLowerCase()
                        .includes(searchQuery.toLowerCase())
                        ? highlightSearchText(segment.text, searchQuery)
                        : segment.text}
                    </p>
                    {isActive && (
                      <div className="flex items-center gap-1 sm:gap-2 text-[10px] sm:text-xs text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Play className="h-2 w-2 sm:h-3 sm:w-3" />
                          <span>Currently playing</span>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </Card>
  );
}

function highlightSearchText(text: string, query: string) {
  if (!query) return text;

  const parts = text.split(new RegExp(`(${query})`, "gi"));

  return (
    <>
      {parts.map((part, i) =>
        part.toLowerCase() === query.toLowerCase() ? (
          <span
            key={i}
            className="bg-yellow-200 dark:bg-yellow-800 rounded px-0.5"
          >
            {part}
          </span>
        ) : (
          part
        )
      )}
    </>
  );
}
