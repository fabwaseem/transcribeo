"use client";

import { motion } from "framer-motion";
import { Shield, Lock, Eye, Server } from "lucide-react";
import { Card } from "@/components/ui/card";

export default function PrivacyPage() {
  const sections = [
    {
      icon: Shield,
      title: "Information We Collect",
      content: [
        "We collect information that you provide directly to us, including:",
        "• YouTube video URLs that you submit for transcription",
        "• Email address (if provided for notifications)",
        "• Usage data to improve our service",
      ],
    },
    {
      icon: Lock,
      title: "How We Use Your Information",
      content: [
        "We use the information we collect to:",
        "• Provide and maintain our transcription service",
        "• Send you notifications about your transcriptions",
        "• Improve our service and user experience",
        "• Communicate with you about our service",
      ],
    },
    {
      icon: Eye,
      title: "Data Protection",
      content: [
        "We take data protection seriously:",
        "• All data is encrypted in transit and at rest",
        "• We don't store your YouTube video content",
        "• We only keep transcripts for 30 days",
        "• You can request data deletion at any time",
      ],
    },
    {
      icon: Server,
      title: "Third-Party Services",
      content: [
        "We use the following third-party services:",
        "• YouTube API for video access",
        "• Cloudflare for security and performance",
        "• Vercel for hosting and analytics",
      ],
    },
  ];

  return (
    <div className="min-h-screen py-20 relative overflow-hidden">
      {/* Background gradients */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-muted/30" />
      <div className="absolute inset-0  opacity-50" />

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center mb-16"
        >
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-4">
            Privacy Policy
          </h1>
          <p className="text-lg text-muted-foreground">
            Last updated: {new Date().toLocaleDateString()}
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto space-y-8">
          {sections.map((section, index) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="p-6 bg-card/50 backdrop-blur-md border-border">
                <div className="flex items-start gap-4">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <section.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold mb-4">
                      {section.title}
                    </h2>
                    <ul className="space-y-2 text-muted-foreground">
                      {section.content.map((item, i) => (
                        <li key={i} className="leading-relaxed">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-center text-muted-foreground mt-12"
          >
            <p>
              If you have any questions about our Privacy Policy, please contact
              us at{" "}
              <a
                href="mailto:privacy@transcriptai.com"
                className="text-primary hover:underline"
              >
                privacy@transcriptai.com
              </a>
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
