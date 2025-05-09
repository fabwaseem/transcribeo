"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Youtube,
  Menu,
  X,
  ChevronRight,
  Twitter,
  Github,
  LogOut,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ModeToggle } from "./ModeToggle";
import { UserDropdown } from "./UserDropdown";
import { useSession, signOut } from "next-auth/react";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { data: session } = useSession();

  return (
    <>
      {/* Sticky Header */}
      <div className="container sticky top-3 z-50 max-lg:px-2">
        <header className="  rounded-full border-b bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60 shadow-sm">
          <div className=" flex h-20 items-center justify-between pl-6 pr-4">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <Youtube className="h-7 w-7 text-primary group-hover:scale-110 transition-transform" />
              <span className="text-2xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/70">
                Transcribeo
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex gap-6 items-center">
              {[
                { href: "#features", label: "Features" },
                { href: "#how-it-works", label: "How It Works" },
                { href: "#demo", label: "Demo" },
                { href: "#pricing", label: "Pricing" },
                { href: "#faq", label: "FAQ" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="relative text-base font-semibold px-2 py-1 transition-colors hover:text-primary focus:text-primary"
                >
                  <span className="relative z-10">{item.label}</span>
                  <span className="absolute left-0 bottom-0 w-full h-0.5 bg-primary/20 scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                </Link>
              ))}
            </nav>

            {/* Desktop Get Started Button or User Dropdown */}
            <div className="hidden lg:flex items-center gap-3">
              <ModeToggle />
              {session ? (
                <UserDropdown />
              ) : (
                <Button className="">
                  <Link href="/signup">Get Started</Link>
                </Button>
              )}
            </div>

            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu className="h-6 w-6" />
            </Button>
          </div>
        </header>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="fixed inset-0 z-50 bg-gradient-to-br from-background/90 to-primary/20 backdrop-blur-xl lg:hidden flex flex-col"
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <div className="flex h-20 mt-3 items-center justify-between px-6 border-b border-muted/40">
              <Link href="/" className="flex items-center gap-2 group">
                <Youtube className="h-7 w-7 text-primary group-hover:scale-110 transition-transform" />
                <span className="text-2xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/70">
                  Transcribeo
                </span>
              </Link>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setMobileMenuOpen(false)}
              >
                <X className="h-6 w-6" />
              </Button>
            </div>
            <nav className="flex flex-col gap-2 px-6 py-8 flex-1">
              {[
                { href: "#features", label: "Features" },
                { href: "#how-it-works", label: "How It Works" },
                { href: "#demo", label: "Demo" },
                { href: "#pricing", label: "Pricing" },
                { href: "#faq", label: "FAQ" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center justify-between text-lg font-semibold px-4 py-4 rounded-xl hover:bg-primary/10 transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <span>{item.label}</span>
                  <ChevronRight className="h-5 w-5 text-primary" />
                </Link>
              ))}
            </nav>
            <div className="px-6 pb-8 flex flex-col gap-3">
              {session ? (
                <Button
                  variant="outline"
                  className="w-full font-bold"
                  onClick={() => signOut()}
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  Logout
                </Button>
              ) : (
                <Button
                  className="w-full font-bold bg-gradient-to-r from-primary to-primary/80 text-white shadow-lg hover:from-primary/80 hover:to-primary px-6 py-3 text-lg"
                  asChild
                >
                  <Link href="/signup" onClick={() => setMobileMenuOpen(false)}>
                    Get Started
                  </Link>
                </Button>
              )}
              <div className="flex justify-center gap-4 mt-6 text-muted-foreground">
                <Link
                  href="#"
                  aria-label="Twitter"
                  className="hover:text-primary"
                >
                  <Twitter className="h-5 w-5" />
                </Link>
                <Link
                  href="#"
                  aria-label="GitHub"
                  className="hover:text-primary"
                >
                  <Github className="h-5 w-5" />
                </Link>
              </div>
              <div className="text-center text-xs text-muted-foreground mt-4">
                &copy; {new Date().getFullYear()} Transcribeo
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
