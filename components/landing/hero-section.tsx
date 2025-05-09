"use client";

import {
  getYoutubeIds,
  isValidYoutubeUrl,
  type YouTubeIdentifiers,
} from "@/lib/utils";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";
import type React from "react";
import { useRef, useState } from "react";
import { toast } from "../ui/use-toast";
import { HeroOptionsModal } from "./hero-options-modal";
import { HeroScrollIndicator } from "./hero-scroll-indicator";
import { HeroUrlInput } from "./hero-url-input";

export function HeroSection() {
  const [youtubeUrl, setYoutubeUrl] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [youtubeIds, setYoutubeIds] = useState<YouTubeIdentifiers>({
    videoId: null,
    playlistId: null,
    channelId: null,
  });
  const [showOptionsModal, setShowOptionsModal] = useState(false);
  const router = useRouter();
  const heroRef = useRef<HTMLDivElement>(null);

  const handleUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const url = e.target.value;
    setYoutubeUrl(url);

    if (isValidYoutubeUrl(url)) {
      const ids = getYoutubeIds(url);
      console.log(ids);
      setYoutubeIds(ids);
    } else {
      setYoutubeIds({
        videoId: null,
        playlistId: null,
        channelId: null,
      });
    }
  };

  const getIdCount = () => {
    let count = 0;
    if (youtubeIds.videoId) count++;
    if (youtubeIds.playlistId) count++;
    if (youtubeIds.channelId) count++;
    return count;
  };

  const handleGenerate = async () => {
    if (!isValidYoutubeUrl(youtubeUrl)) {
      toast({
        title: "Invalid YouTube URL",
        description: "Please enter a valid YouTube URL",
      });
      return;
    }

    if (getIdCount() > 1) {
      setShowOptionsModal(true);
      return;
    }

    if (youtubeIds.videoId) {
      setIsGenerating(true);
      router.push(`/transcript?v=${encodeURIComponent(youtubeIds.videoId)}`);
      return;
    }
    if (youtubeIds.playlistId) {
      setIsGenerating(true);
      router.push(
        `/transcript?list=${encodeURIComponent(youtubeIds.playlistId)}`
      );
      return;
    }
    if (youtubeIds.channelId) {
      setIsGenerating(true);
      router.push(`/transcript?c=${encodeURIComponent(youtubeIds.channelId)}`);
      return;
    }
  };

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        setYoutubeUrl(text);
        if (isValidYoutubeUrl(text)) {
          const ids = getYoutubeIds(text);
          setYoutubeIds(ids);
        } else {
          setYoutubeIds({
            videoId: null,
            playlistId: null,
            channelId: null,
          });
        }
      }
    } catch (err) {
      toast({
        title: "Paste failed",
        description: "Could not read from clipboard.",
      });
    }
  };

  return (
    <section ref={heroRef} className="relative overflow-hidden pb-20  pt-20">
      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-4xl"
        >
          <div className="text-center mb-12">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary"
            >
              <span className="flex items-center gap-1">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Introducing Transcribeo</span>
              </span>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="mt-6 text-5xl font-extrabold tracking-tight sm:text-6xl md:text-7xl lg:text-8xl"
            >
              Transform{" "}
              <span className="text-primary inline-block">YouTube</span> into{" "}
              <span className="text-primary inline-block">Text</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="mt-8 text-xl text-muted-foreground max-w-2xl mx-auto"
            >
              Extract transcripts from any YouTube video, playlist, or entire
              channel with a single click. Process all videos automatically and
              save hours of manual work.
            </motion.p>
          </div>

          <HeroUrlInput
            youtubeUrl={youtubeUrl}
            isGenerating={isGenerating}
            youtubeIds={youtubeIds}
            onUrlChange={handleUrlChange}
            onGenerate={handleGenerate}
            onPaste={handlePaste}
          />
        </motion.div>
      </div>

      <HeroScrollIndicator />

      <HeroOptionsModal
        isOpen={showOptionsModal}
        onClose={() => setShowOptionsModal(false)}
        youtubeIds={youtubeIds}
        isGenerating={isGenerating}
        onVideoGenerate={() => {
          setShowOptionsModal(false);
          if (youtubeIds.videoId) {
            setIsGenerating(true);
            router.push(
              `/transcript?v=${encodeURIComponent(youtubeIds.videoId)}`
            );
          }
        }}
        onPlaylistGenerate={() => {
          setShowOptionsModal(false);
          if (youtubeIds.playlistId) {
            setIsGenerating(true);
            router.push(
              `/transcript?list=${encodeURIComponent(youtubeIds.playlistId)}`
            );
          }
        }}
        onChannelGenerate={() => {
          setShowOptionsModal(false);
          if (youtubeIds.channelId) {
            setIsGenerating(true);
            router.push(
              `/transcript?c=${encodeURIComponent(youtubeIds.channelId)}`
            );
          }
        }}
      />
    </section>
  );
}
