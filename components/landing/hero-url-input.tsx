import { motion } from "framer-motion";
import { Loader, Youtube } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { YouTubeIdentifiers } from "@/lib/utils";

interface HeroUrlInputProps {
  youtubeUrl: string;
  isGenerating: boolean;
  youtubeIds: YouTubeIdentifiers;
  onUrlChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onGenerate: () => void;
  onPaste: () => void;
}

export function HeroUrlInput({
  youtubeUrl,
  isGenerating,
  youtubeIds,
  onUrlChange,
  onGenerate,
  onPaste,
}: HeroUrlInputProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8, duration: 0.8 }}
      className="mt-10 relative z-10"
    >
      <div className="relative max-w-3xl mx-auto flex flex-col items-center gap-6">
        <div className="w-full flex items-center bg-background/50 backdrop-blur-sm rounded-full shadow-2xl border overflow-hidden p-1.5">
          <div className="flex items-center justify-center pl-5 pr-3">
            <Youtube className="h-7 w-7 text-muted-foreground" />
          </div>
          <Input
            id="youtube-url"
            type="text"
            placeholder="Paste your video link here"
            value={youtubeUrl}
            onChange={onUrlChange}
            className="h-16 border-0 shadow-none focus-visible:ring-0 focus-visible:ring-offset-0 !text-xl flex-1 bg-transparent! placeholder:text-muted-foreground"
          />
          <div className="p-1">
            {youtubeUrl.trim() === "" ? (
              <Button
                type="button"
                variant="secondary"
                className="h-14 px-10 text-lg font-bold rounded-full transition-all duration-300"
                onClick={onPaste}
              >
                Paste
              </Button>
            ) : (
              <Button
                onClick={onGenerate}
                className="h-14 px-10 text-lg font-bold rounded-full transition-all duration-300"
                disabled={
                  isGenerating ||
                  (!youtubeIds.videoId &&
                    !youtubeIds.playlistId &&
                    !youtubeIds.channelId)
                }
              >
                {isGenerating ? (
                  <span className="flex items-center">
                    <Loader className="animate-spin -ml-1 mr-2 h-4 w-4" />
                    Generating...
                  </span>
                ) : (
                  <span>Generate</span>
                )}
              </Button>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
