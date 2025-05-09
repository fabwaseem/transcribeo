"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HelpCircle, Sparkles } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function FaqSection() {
  const ref = useRef<HTMLDivElement>(null);

  const faqs = [
    {
      question: "How accurate are the transcriptions?",
      answer:
        "Our AI-powered transcription service achieves high accuracy for clear audio in English. The accuracy may vary depending on audio quality, background noise, and accents. We continuously improve our models to provide the best possible results.",
    },
    {
      question: "How long does it take to generate a transcript?",
      answer:
        "Most videos are processed within minutes. The exact time depends on the video length and server load. You'll receive an email notification when your transcript is ready.",
    },
    {
      question: "What languages are supported?",
      answer:
        "Currently, we support English transcription. We're working on adding support for more languages in the future. Stay tuned for updates!",
    },
    {
      question: "Can I edit the transcripts after they're generated?",
      answer:
        "Yes! You can easily edit your transcripts directly in our platform. Our simple editor allows you to make corrections, add timestamps, and format your text as needed.",
    },
    {
      question: "What video formats are supported?",
      answer:
        "You can transcribe any public YouTube video by simply pasting its URL. We support all standard YouTube video formats and lengths.",
    },
    {
      question: "Is there a limit to how many videos I can transcribe?",
      answer:
        "Our free service allows you to transcribe videos with reasonable usage limits. This helps us maintain quality service for all users.",
    },
    {
      question: "How do I get started?",
      answer:
        "Getting started is easy! Just paste a YouTube video URL, and our system will generate a transcript for you. No account required for basic usage.",
    },
  ];

  return (
    <section
      id="faq"
      ref={ref}
      className="py-20 md:py-32 relative overflow-hidden"
    >
      {/* Modern gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-muted/30" />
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
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <div className="inline-flex items-center rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
            <HelpCircle className="h-4 w-4 mr-2" />
            <span>FAQs</span>
          </div>
          <h2 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Everything you need to know about our transcription service.
          </p>
        </motion.div>

        <div className="mt-16 max-w-3xl mx-auto">
          <Accordion
            type="single"
            collapsible
            className="w-full rounded-2xl shadow-xl bg-card/50 backdrop-blur-md border border-border"
          >
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border-b last:border-b-0"
              >
                <AccordionTrigger className="flex items-center gap-3 px-6 py-5 text-lg font-semibold text-foreground hover:text-primary transition-colors">
                  <HelpCircle className="h-5 w-5 text-primary/60" />
                  <span>{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="px-8 py-6 text-base text-muted-foreground bg-gradient-to-br from-primary/5 to-muted/10 dark:from-primary/10 dark:to-muted/20">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          <div className="mt-10 text-center">
            <span className="text-base text-muted-foreground">
              Still have questions?
            </span>
            <Button
              asChild
              variant="link"
              className="ml-2 text-primary font-semibold hover:text-primary/80"
            >
              <Link href="/contact">Contact us</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
