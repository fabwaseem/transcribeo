import Link from "next/link";
import { Youtube, Github, Mail, FileText } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative pt-12 pb-8 overflow-hidden border-t">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background to-muted/30" />

      {/* Decorative elements */}
      <div className="absolute inset-0  opacity-50" />

      <div className="container relative z-10">
        <div className="max-w-2xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <FileText className="h-6 w-6 text-primary" />
            <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/60">
              Transcribeo
            </span>
          </div>

          <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
            Transform YouTube content into searchable text. Extract transcripts
            from videos, playlists, and channels automatically.
          </p>

          <div className="flex items-center justify-center gap-6 mb-8">
            <Link
              href="https://github.com/yourusername/transcribeo"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="GitHub"
            >
              <Github className="h-5 w-5" />
            </Link>
            <Link
              href="mailto:contact@transcribeo.com"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="Email"
            >
              <Mail className="h-5 w-5" />
            </Link>
            <Link
              href="https://youtube.com/@transcribeo"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="YouTube"
            >
              <Youtube className="h-5 w-5" />
            </Link>
          </div>

          <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
            <Link
              href="/privacy"
              className="hover:text-primary transition-colors"
            >
              Privacy
            </Link>
            <Link
              href="/terms"
              className="hover:text-primary transition-colors"
            >
              Terms
            </Link>
            <Link
              href="/contact"
              className="hover:text-primary transition-colors"
            >
              Contact
            </Link>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border/40 text-center">
          <p className="text-sm text-muted-foreground/80">
            &copy; {new Date().getFullYear()} Transcribeo. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
