"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FileText, Youtube } from "lucide-react";

export function CtaSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section
      ref={ref}
      className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground py-20 md:py-32 relative overflow-hidden"
    >
      {/* Subtle background icons */}
      <Youtube className="absolute -top-10 -right-10 w-48 h-48 text-white/10 pointer-events-none" />
      <FileText className="absolute -bottom-10 -left-10 w-48 h-48 text-white/10 pointer-events-none" />

      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 20 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl drop-shadow-lg">
            Transform Your YouTube Videos into Text
          </h2>
          <p className="mt-4 text-lg opacity-90">
            Get accurate transcripts instantly. Perfect for content creators,
            researchers, and anyone who wants to make their videos more
            accessible.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              asChild
            >
              <Link href="/transcribe">Try It Now - It&apos;s Free</Link>
            </Button>
            <Button
              variant="outline"
              asChild
            >
              <Link href="/how-it-works">Learn More</Link>
            </Button>
          </div>
          <p className="mt-6 text-sm opacity-80">
            No credit card required. Start transcribing your videos in seconds.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
