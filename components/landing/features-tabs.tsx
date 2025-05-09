"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  CheckCircle2,
  Zap,
  ArrowRight,
  Play,
  FileText,
  BarChart,
} from "lucide-react";

export function FeaturesTabsSection() {
  const [activeTab, setActiveTab] = useState("single");
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section
      id="features"
      ref={ref}
      className="py-20 md:py-32 bg-gradient-to-b from-background to-muted/20"
    >
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 20 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <div className="inline-flex items-center rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
            <Zap className="h-4 w-4 mr-2" />
            <span>Powerful Features</span>
          </div>
          <h2 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/60">
            Everything you need to extract value from YouTube content
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Our advanced AI technology accurately transcribes any YouTube
            content, making it searchable and accessible.
          </p>
        </motion.div>

        <div className="mt-16">
          <Tabs
            defaultValue="single"
            className="w-full"
            onValueChange={setActiveTab}
          >
            <div className="flex justify-center mb-12">
              <TabsList className="grid grid-cols-3 w-full max-w-xl bg-muted/50 p-2 rounded-2xl h-13">
                <TabsTrigger
                  value="single"
                  className="data-[state=active]:bg-background data-[state=active]:shadow-lg rounded-xl px-6 py-3 text-base font-semibold"
                >
                  <FileText className="h-5 w-5 mr-2" />
                  Single Video
                </TabsTrigger>
                <TabsTrigger
                  value="playlist"
                  className="data-[state=active]:bg-background data-[state=active]:shadow-lg rounded-xl px-6 py-3 text-base font-semibold"
                >
                  <Play className="h-5 w-5 mr-2" />
                  Playlist
                </TabsTrigger>
                <TabsTrigger
                  value="channel"
                  className="data-[state=active]:bg-background data-[state=active]:shadow-lg rounded-xl px-6 py-3 text-base font-semibold"
                >
                  <BarChart className="h-5 w-5 mr-2" />
                  Channel
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="single" className="mt-0">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                  className="space-y-8"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-primary/10 text-primary">
                      <FileText className="h-6 w-6" />
                    </div>
                    <h3 className="text-2xl font-bold">
                      Single Video Transcription
                    </h3>
                  </div>
                  <p className="text-muted-foreground text-lg">
                    Quickly generate accurate transcripts from any YouTube video
                    with a simple URL paste. Our AI technology ensures
                    high-quality results with timestamps and speaker detection.
                  </p>
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span>Accurate transcription with 98% accuracy</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span>Speaker detection and timestamps</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span>Multiple export formats (TXT, SRT, VTT, JSON)</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span>Built-in editor for corrections</span>
                    </li>
                  </ul>
                  <Button size="lg" className="mt-6" asChild>
                    <Link href="/signup">
                      Try It Now <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="relative rounded-2xl overflow-hidden shadow-2xl border border-muted/50 bg-gradient-to-br from-background to-muted/20 max-w-md mx-auto"
                >
                  <Image
                    src="/placeholder.svg?height=300&width=500"
                    width={500}
                    height={300}
                    alt="Single video transcription"
                    className="w-full h-auto"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
                    <div className="p-6 text-white">
                      <h4 className="text-xl font-semibold">
                        How AI is Transforming Content Creation
                      </h4>
                      <div className="flex items-center gap-3 mt-2">
                        <Badge
                          variant="secondary"
                          className="bg-white/20 hover:bg-white/30 text-white"
                        >
                          10:24
                        </Badge>
                        <span className="text-sm text-white/80">
                          1.2M views
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </TabsContent>

            <TabsContent value="playlist" className="mt-0">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{
                    opacity: activeTab === "playlist" ? 1 : 0,
                    x: activeTab === "playlist" ? 0 : -20,
                  }}
                  transition={{ duration: 0.5 }}
                  className="space-y-8"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-primary/10 text-primary">
                      <Play className="h-6 w-6" />
                    </div>
                    <h3 className="text-2xl font-bold">
                      Playlist Transcription
                    </h3>
                  </div>
                  <p className="text-muted-foreground text-lg">
                    Process entire playlists at once, saving hours of manual
                    work. Perfect for course creators, educators, and content
                    marketers who need to transcribe multiple related videos.
                  </p>
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span>Batch processing of up to 50 videos</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span>Organized by video with metadata</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span>Cross-video search functionality</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span>Bulk download options</span>
                    </li>
                  </ul>
                  <Button size="lg" className="mt-6" asChild>
                    <Link href="/signup">
                      Try It Now <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{
                    opacity: activeTab === "playlist" ? 1 : 0,
                    x: activeTab === "playlist" ? 0 : 20,
                  }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="grid grid-cols-1 gap-3 max-w-md mx-auto"
                >
                  {[1, 2, 3].map((item) => (
                    <div
                      key={item}
                      className="relative rounded-xl overflow-hidden shadow-lg border border-muted/50 bg-gradient-to-br from-background to-muted/20 flex hover:scale-[1.02] transition-transform"
                    >
                      <div className="w-1/3 relative">
                        <Image
                          src={`/placeholder.svg?height=100&width=160&text=Video ${item}`}
                          width={160}
                          height={100}
                          alt={`Playlist video ${item}`}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                          <Play className="h-6 w-6 text-white" />
                        </div>
                      </div>
                      <div className="p-4 flex-1">
                        <h4 className="font-medium line-clamp-1">
                          Video {item}: Understanding AI Concepts
                        </h4>
                        <div className="flex items-center gap-2 mt-2">
                          <Badge
                            variant="secondary"
                            className="bg-primary/10 text-primary"
                          >
                            8:45
                          </Badge>
                          <span className="text-sm text-muted-foreground">
                            Part {item} of 10
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                  <div className="flex items-center justify-center p-4 rounded-xl border border-dashed border-muted/50 bg-muted/20">
                    <span className="text-sm text-muted-foreground">
                      + 7 more videos in this playlist
                    </span>
                  </div>
                </motion.div>
              </div>
            </TabsContent>

            <TabsContent value="channel" className="mt-0">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{
                    opacity: activeTab === "channel" ? 1 : 0,
                    x: activeTab === "channel" ? 0 : -20,
                  }}
                  transition={{ duration: 0.5 }}
                  className="space-y-8"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-primary/10 text-primary">
                      <BarChart className="h-6 w-6" />
                    </div>
                    <h3 className="text-2xl font-bold">
                      Channel Transcription
                    </h3>
                  </div>
                  <p className="text-muted-foreground text-lg">
                    Transcribe all videos from a channel to create a searchable
                    knowledge base from your favorite creators. Perfect for
                    researchers, fans, and content analysts.
                  </p>
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span>Process entire YouTube channels</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span>Advanced filtering and categorization</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span>Topic extraction and summarization</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span>Comprehensive analytics</span>
                    </li>
                  </ul>
                  <Button size="lg" className="mt-6" asChild>
                    <Link href="/signup">
                      Try It Now <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{
                    opacity: activeTab === "channel" ? 1 : 0,
                    x: activeTab === "channel" ? 0 : 20,
                  }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="relative rounded-2xl overflow-hidden shadow-2xl border border-muted/50 bg-gradient-to-br from-background to-muted/20 max-w-md mx-auto"
                >
                  <div className="bg-muted/20 p-4 flex items-center gap-4 border-b border-muted/50">
                    <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <Play className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg">
                        Tech Insights Channel
                      </h4>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-sm text-muted-foreground">
                          245 videos
                        </span>
                        <span className="text-sm text-muted-foreground">•</span>
                        <span className="text-sm text-muted-foreground">
                          1.8M subscribers
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3 p-4">
                    {[1, 2, 3, 4].map((item) => (
                      <div
                        key={item}
                        className="relative rounded-lg overflow-hidden group hover:scale-[1.02] transition-transform"
                      >
                        <Image
                          src={`/placeholder.svg?height=100&width=160&text=Video ${item}`}
                          width={160}
                          height={100}
                          alt={`Channel video ${item}`}
                          className="w-full h-auto"
                        />
                        <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Play className="h-5 w-5 text-white" />
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </section>
  );
}
