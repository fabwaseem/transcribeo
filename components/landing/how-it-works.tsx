"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Link, Settings, Download, Sparkles } from "lucide-react";

export function HowItWorksSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const steps = [
    {
      number: 1,
      title: "Paste YouTube URL",
      description:
        "Simply paste the URL of any YouTube video you want to transcribe. Our system works with single videos, playlists, and channels.",
      icon: Link,
    },
    {
      number: 2,
      title: "AI Processing",
      description:
        "Our advanced AI analyzes the audio and generates accurate transcripts with timestamps and speaker detection.",
      icon: Settings,
    },
    {
      number: 3,
      title: "Get Your Transcript",
      description:
        "Download your transcript in multiple formats or edit it directly in our platform. Ready to use in seconds.",
      icon: Download,
    },
  ];

  return (
    <section
      id="how-it-works"
      ref={ref}
      className="py-20 md:py-32 relative overflow-hidden"
    >
      {/* Background gradients */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-muted/30" />
      <div className="absolute inset-0  opacity-50" />

      {/* Animated sparkles */}
      <div className="absolute inset-0 overflow-hidden">
        <Sparkles className="absolute top-1/4 left-1/4 w-8 h-8 text-primary/20 animate-float" />
        <Sparkles className="absolute top-3/4 right-1/4 w-6 h-6 text-primary/20 animate-float-delay-1" />
        <Sparkles className="absolute bottom-1/4 left-1/3 w-7 h-7 text-primary/20 animate-float-delay-2" />
      </div>

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 20 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <div className="inline-flex items-center rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
            <Sparkles className="h-4 w-4 mr-2" />
            <span>Simple Process</span>
          </div>
          <h2 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl">
            How It Works
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Get your transcripts in three simple steps - no technical knowledge
            required.
          </p>
        </motion.div>

        <div className="mt-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {steps.map((step, idx) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 20 }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="group relative"
              >
                {/* Connecting line */}
                {idx < steps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-primary/20 group-hover:bg-primary/40 transition-colors" />
                )}

                <div className="bg-card/50 backdrop-blur-md border border-border rounded-2xl shadow-lg p-6 flex flex-col justify-between min-h-[220px] transition-all duration-300 hover:shadow-primary/20 hover:border-primary/50">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary">
                        <step.icon className="h-4 w-4" />
                      </div>
                      <span className="text-base font-semibold text-primary">
                        Step {step.number}
                      </span>
                    </div>
                    {idx < steps.length - 1 && (
                      <ArrowRight className="h-5 w-5 text-primary/60 group-hover:text-primary transition-colors" />
                    )}
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-foreground mb-2 group-hover:text-primary transition-colors">
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
