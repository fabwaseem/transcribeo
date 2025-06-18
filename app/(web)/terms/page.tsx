"use client";

import { motion } from "framer-motion";
import { Scale, AlertCircle, FileText, CheckCircle } from "lucide-react";
import { Card } from "@/components/ui/card";

export default function TermsPage() {
  const sections = [
    {
      icon: Scale,
      title: "Acceptance of Terms",
      content: [
        "By accessing and using TranscriptAI, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our service.",
        "We reserve the right to modify these terms at any time. Continued use of the service after changes constitutes acceptance of the modified terms.",
      ],
    },
    {
      icon: AlertCircle,
      title: "Service Usage",
      content: [
        "Our service is provided 'as is' and we make no warranties about its reliability or availability.",
        "You agree to use our service only for lawful purposes and in accordance with YouTube's Terms of Service.",
        "We reserve the right to limit or terminate service for users who violate these terms.",
      ],
    },
    {
      icon: FileText,
      title: "Content and Copyright",
      content: [
        "You retain all rights to your original content.",
        "By using our service, you grant us a limited license to process and store your content for transcription purposes.",
        "You are responsible for ensuring you have the right to transcribe any content you submit.",
        "We respect copyright and expect users to do the same.",
      ],
    },
    {
      icon: CheckCircle,
      title: "User Responsibilities",
      content: [
        "You must provide accurate information when using our service.",
        "You are responsible for maintaining the security of your account.",
        "You agree not to use our service for any illegal or unauthorized purposes.",
        "You will not attempt to reverse engineer or interfere with our service.",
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
            Terms of Service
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
                    <div className="space-y-3 text-muted-foreground">
                      {section.content.map((item, i) => (
                        <p key={i} className="leading-relaxed">
                          {item}
                        </p>
                      ))}
                    </div>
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
              If you have any questions about our Terms of Service, please
              contact us at{" "}
              <a
                href="mailto:legal@transcriptai.com"
                className="text-primary hover:underline"
              >
                legal@transcriptai.com
              </a>
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
