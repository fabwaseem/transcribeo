import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Video, ListVideo, Users, ArrowRight } from "lucide-react";
import type { YouTubeIdentifiers } from "@/lib/utils";

interface HeroOptionsModalProps {
  isOpen: boolean;
  onClose: () => void;
  youtubeIds: YouTubeIdentifiers;
  isGenerating: boolean;
  onVideoGenerate: () => void;
  onPlaylistGenerate: () => void;
  onChannelGenerate: () => void;
}

export function HeroOptionsModal({
  isOpen,
  onClose,
  youtubeIds,
  isGenerating,
  onVideoGenerate,
  onPlaylistGenerate,
  onChannelGenerate,
}: HeroOptionsModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md mx-auto rounded-2xl p-8 bg-card/50 backdrop-blur-md border-border shadow-2xl">
        <DialogHeader className="w-full">
          <DialogTitle className="text-2xl font-bold text-foreground mb-2 tracking-tight w-full">
            Choose Your Option
          </DialogTitle>
          <p className="text-muted-foreground text-sm">
            Select what you&apos;d like to transcribe
          </p>
        </DialogHeader>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="flex flex-col gap-4 w-full mt-6"
        >
          {youtubeIds.videoId && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              <Button
                variant="outline"
                onClick={onVideoGenerate}
                disabled={isGenerating}
                className="w-full h-auto py-4 px-6 bg-background/50 hover:bg-primary/10 border-border hover:border-primary/50 transition-colors"
              >
                <div className="flex items-center gap-4 w-full">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <Video className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1 text-left">
                    <div className="font-medium">Single Video</div>
                    <div className="text-sm text-muted-foreground">
                      Transcribe one video
                    </div>
                  </div>
                  <ArrowRight className="h-5 w-5 text-muted-foreground" />
                </div>
              </Button>
            </motion.div>
          )}

          {youtubeIds.playlistId && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.2 }}
            >
              <Button
                onClick={onPlaylistGenerate}
                disabled={isGenerating}
                className="w-full h-auto py-4 px-6 bg-background/50 hover:bg-primary/10 border-border hover:border-primary/50 transition-colors"
              >
                <div className="flex items-center gap-4 w-full">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <ListVideo className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1 text-left">
                    <div className="font-medium">Playlist</div>
                    <div className="text-sm text-muted-foreground">
                      Transcribe all videos in a playlist
                    </div>
                  </div>
                  <ArrowRight className="h-5 w-5 text-muted-foreground" />
                </div>
              </Button>
            </motion.div>
          )}

          {youtubeIds.channelId && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.3 }}
            >
              <Button
                onClick={onChannelGenerate}
                disabled={isGenerating}
                className="w-full h-auto py-4 px-6 bg-background/50 hover:bg-primary/10 border-border hover:border-primary/50 transition-colors"
              >
                <div className="flex items-center gap-4 w-full">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <Users className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1 text-left">
                    <div className="font-medium">Channel</div>
                    <div className="text-sm text-muted-foreground">
                      Transcribe videos from a channel
                    </div>
                  </div>
                  <ArrowRight className="h-5 w-5 text-muted-foreground" />
                </div>
              </Button>
            </motion.div>
          )}
        </motion.div>
      </DialogContent>
    </Dialog>
  );
}
