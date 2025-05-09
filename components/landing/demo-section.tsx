"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { Play, Pause, FileText, Download, Youtube, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function DemoSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const [activeVideo, setActiveVideo] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  // Demo video data
  const demoVideos = [
    {
      id: "demo1",
      title: "How AI is Transforming Content Creation",
      thumbnail: "/placeholder.svg?height=240&width=400",
      duration: "10:24",
      views: "1.2M",
      transcript:
        "Welcome to this video about AI and content creation. Today we'll be discussing how artificial intelligence is transforming the way we create and consume digital content. From automated video editing to intelligent content recommendations, AI is everywhere in the digital media landscape...",
    },
    {
      id: "demo2",
      title: "The Future of Digital Media",
      thumbnail: "/placeholder.svg?height=240&width=400",
      duration: "8:15",
      views: "856K",
      transcript:
        "In this video, we're exploring the future of digital media and how emerging technologies are reshaping the landscape. We'll cover everything from AI-driven content creation to immersive experiences and the evolution of social platforms...",
    },
    {
      id: "demo3",
      title: "Machine Learning for Beginners",
      thumbnail: "/placeholder.svg?height=240&width=400",
      duration: "15:30",
      views: "2.4M",
      transcript:
        "Hello everyone! Today we're diving into machine learning fundamentals for absolute beginners. We'll start with the basic concepts, explore different types of machine learning algorithms, and see how they're applied in real-world scenarios...",
    },
  ];

  const togglePlayPause = () => {
    setIsPlaying((prev) => !prev);
  };

  return (
    <section
      id="demo"
      ref={ref}
      className="py-20 md:py-32 relative overflow-hidden"
    >
      {/* Background gradients */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-muted/30" />
      <div className="absolute inset-0  opacity-50" />

      {/* Animated elements */}
      <div className="absolute inset-0 overflow-hidden">
        <Youtube className="absolute top-1/4 left-1/4 w-8 h-8 text-primary/20 animate-float" />
        <FileText className="absolute top-3/4 right-1/4 w-6 h-6 text-primary/20 animate-float-delay-1" />
        <Clock className="absolute bottom-1/4 left-1/3 w-7 h-7 text-primary/20 animate-float-delay-2" />
      </div>

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 20 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <div className="inline-flex items-center rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
            <Youtube className="h-4 w-4 mr-2" />
            <span>Live Demo</span>
          </div>
          <h2 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl">
            See It in Action
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Experience how our AI transforms YouTube videos into accurate,
            editable transcripts in seconds.
          </p>
        </motion.div>

        <div className="mt-16 flex flex-col md:flex-row gap-10 items-start">
          {/* Video Selector */}
          <div className="w-full md:w-1/3 space-y-6">
            <h3 className="text-lg font-bold mb-2 text-foreground">
              Try It Yourself
            </h3>
            <div className="flex flex-col gap-4">
              {demoVideos.map((video, idx) => (
                <motion.button
                  key={video.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: isInView ? 1 : 0, x: isInView ? 0 : -20 }}
                  transition={{ duration: 0.5, delay: 0.2 + idx * 0.1 }}
                  className={`group flex items-center gap-4 rounded-xl border transition-all px-4 py-3 shadow-sm backdrop-blur-md bg-card/50 hover:bg-card/80 focus:outline-none ${
                    activeVideo === idx
                      ? "border-primary ring-2 ring-primary/30 shadow-lg"
                      : "border-border hover:border-primary/40"
                  }`}
                  onClick={() => setActiveVideo(idx)}
                >
                  <div className="relative h-16 w-28 rounded-lg overflow-hidden flex-shrink-0">
                    <Image
                      src={video.thumbnail}
                      fill
                      alt={video.title}
                      className="object-cover transition-transform group-hover:scale-105"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/40 transition-colors">
                      <Play className="h-6 w-6 text-white" />
                    </div>
                    <Badge className="absolute bottom-1 right-1 bg-black/70 text-xs px-2 py-0.5">
                      {video.duration}
                    </Badge>
                  </div>
                  <div className="flex-1 text-left">
                    <div className="font-semibold text-base line-clamp-2 text-foreground group-hover:text-primary transition-colors">
                      {video.title}
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">
                      {video.views} views
                    </div>
                  </div>
                  {activeVideo === idx && (
                    <div className="ml-2 h-3 w-3 rounded-full bg-primary shadow-lg border-2 border-background" />
                  )}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Main Demo Area */}
          <div className="w-full md:w-2/3 flex flex-col gap-8">
            {/* Video Player */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 20 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="rounded-2xl overflow-hidden border border-border shadow-xl bg-card/50 backdrop-blur-md relative group"
            >
              <div className="relative aspect-video bg-black">
                <Image
                  src={demoVideos[activeVideo].thumbnail}
                  fill
                  alt={demoVideos[activeVideo].title}
                  className="object-cover transition-transform group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/40 group-hover:bg-black/50 transition-colors">
                  <Button
                    size="icon"
                    variant="outline"
                    className="rounded-full h-16 w-16 bg-white/20 backdrop-blur-md border-white/30 hover:bg-white/30 transition-all flex items-center justify-center"
                    onClick={togglePlayPause}
                  >
                    {isPlaying ? (
                      <Pause className="h-8 w-8 text-white" />
                    ) : (
                      <Play className="h-8 w-8 text-white ml-1" />
                    )}
                  </Button>
                </div>
                <div className="absolute top-3 left-3">
                  <Badge className="bg-black/70 text-white text-xs px-2 py-0.5">
                    {demoVideos[activeVideo].duration}
                  </Badge>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                  <h3 className="text-white font-bold text-lg drop-shadow-md">
                    {demoVideos[activeVideo].title}
                  </h3>
                </div>
              </div>
            </motion.div>

            {/* Transcript Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 20 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="rounded-2xl overflow-hidden border border-border shadow-lg bg-card/50 backdrop-blur-md group"
            >
              <div className="bg-muted/40 p-4 flex items-center justify-between border-b border-border">
                <div className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-primary" />
                  <h3 className="font-bold text-foreground">
                    Generated Transcript
                  </h3>
                </div>
                <Badge
                  variant="outline"
                  className="text-xs bg-primary/10 text-primary border-primary/20"
                >
                  98% Accuracy
                </Badge>
              </div>
              <div className="p-4 max-h-56 overflow-y-auto bg-card/80">
                <p className="whitespace-pre-line text-sm text-muted-foreground">
                  {demoVideos[activeVideo].transcript}
                </p>
              </div>
              <div className="bg-muted/40 p-3 border-t border-border flex justify-between items-center">
                <span className="text-xs text-muted-foreground">
                  Generated in 12 seconds
                </span>
                <Button
                  size="sm"
                  variant="outline"
                  className="flex items-center gap-2 hover:bg-primary/10 hover:text-primary transition-colors"
                >
                  <Download className="h-4 w-4" /> Download Transcript
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
