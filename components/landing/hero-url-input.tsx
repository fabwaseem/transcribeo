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
      <div className="relative max-w-2xl mx-auto flex flex-col items-center gap-6">
        <div
          className="w-full flex items-center bg-white dark:bg-gray-900 rounded-full shadow-2xl border-2 border-primary/30 overflow-hidden px-2 py-2"
          style={{ boxShadow: "0 4px 24px 0 rgba(0,0,0,0.07)" }}
        >
          <div className="flex items-center justify-center pl-4">
            <Youtube className="h-6 w-6 text-primary" />
          </div>
          <Input
            id="youtube-url"
            type="text"
            placeholder="Paste your video link here"
            value={youtubeUrl}
            onChange={onUrlChange}
            className="h-16 border-0 shadow-none focus-visible:ring-0 focus-visible:ring-offset-0 !text-lg flex-1 bg-transparent placeholder:text-muted-foreground"
          />
          <div className="p-1.5 pr-2">
            {youtubeUrl.trim() === "" ? (
              <Button
                type="button"
                className="h-12 px-8 text-base font-bold rounded-full transition-all duration-300  shadow-lg"
                onClick={onPaste}
              >
                Paste
              </Button>
            ) : (
              <Button
                onClick={onGenerate}
                className="h-12 px-8 text-base font-bold rounded-full transition-all duration-300 bg-gradient-to-r  shadow-lg"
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
