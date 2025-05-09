"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { CheckCircle, X, Star, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";

export function PricingSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const plans = [
    {
      name: "Free",
      description: "Perfect for individual creators and casual users.",
      price: "$0",
      features: [
        "Unlimited single video transcriptions",
        "Basic export formats (TXT, SRT)",
        "Standard accuracy",
        "Email support",
        "Up to 10 videos per playlist/channel",
        "Basic editing tools",
      ],
      limitations: [
        "No batch processing",
        "No advanced features",
        "No API access",
      ],
      cta: "Get Started",
      popular: false,
    },
    {
      name: "Pro",
      description: "For power users who need advanced features.",
      price: "$19",
      features: [
        "Everything in Free, plus:",
        "Unlimited playlist & channel transcriptions",
        "All export formats (TXT, SRT, VTT, JSON)",
        "High accuracy with timestamps",
        "Speaker detection",
        "Advanced editing tools",
        "Batch processing",
        "Priority support",
        "API access",
      ],
      limitations: [],
      cta: "Upgrade to Pro",
      popular: true,
    },
  ];

  return (
    <section
      id="pricing"
      ref={ref}
      className="py-20 md:py-32 relative overflow-hidden"
    >
      {/* Background gradients */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-muted/30" />
      <div className="absolute inset-0  opacity-50" />

      {/* Animated sparkles */}
      <div className="absolute inset-0 overflow-hidden">
        <Star className="absolute top-1/4 left-1/4 w-8 h-8 text-primary/20 animate-float" />
        <Star className="absolute top-3/4 right-1/4 w-6 h-6 text-primary/20 animate-float-delay-1" />
        <Star className="absolute bottom-1/4 left-1/3 w-7 h-7 text-primary/20 animate-float-delay-2" />
      </div>

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 20 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <div className="inline-flex items-center rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
            <Zap className="h-4 w-4 mr-2" />
            <span>Simple Pricing</span>
          </div>
          <h2 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl">
            Choose Your Plan
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Start free and upgrade when you need more power.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 20 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={plan.popular ? "md:scale-105 z-10" : ""}
            >
              <Card
                className={`h-full relative overflow-hidden rounded-2xl shadow-xl border-2 transition-all duration-300 hover:shadow-primary/20 ${
                  plan.popular
                    ? "border-primary bg-card/80 backdrop-blur-md"
                    : "border-border bg-card/50"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -right-12 top-6 rotate-45 bg-primary px-10 py-1 text-xs font-medium text-primary-foreground shadow-lg">
                    <Star className="inline-block mr-1 h-4 w-4" /> Popular
                  </div>
                )}
                <CardHeader className="p-8 pb-4">
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="text-2xl font-bold text-foreground">
                      {plan.name}
                    </h3>
                    <div className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                      {plan.name === "Free" ? "Limited" : "Unlimited"}
                    </div>
                  </div>
                  <div className="mb-4 flex items-end gap-2">
                    <span className="text-5xl font-bold text-foreground">
                      {plan.price}
                    </span>
                    <span className="text-muted-foreground mb-1">
                      {plan.name === "Free" ? "forever" : "/month"}
                    </span>
                  </div>
                  <p className="mb-6 text-sm text-muted-foreground">
                    {plan.description}
                  </p>
                </CardHeader>
                <CardContent className="p-8 pt-0">
                  <ul className="mb-6 space-y-3 text-sm">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-center text-foreground">
                        <CheckCircle className="mr-2 h-4 w-4 text-primary" />
                        <span>{feature}</span>
                      </li>
                    ))}
                    {plan.limitations.map((limitation, i) => (
                      <li
                        key={i}
                        className="flex items-center text-muted-foreground"
                      >
                        <X className="mr-2 h-4 w-4 text-muted-foreground" />
                        <span>{limitation}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter className="p-8 pt-0">
                  <Button
                    variant={plan.popular ? "default" : "outline"}
                    className={`w-full font-semibold text-base py-3 transition-all duration-300 ${
                      plan.popular
                        ? "hover:shadow-lg hover:shadow-primary/20"
                        : "hover:bg-primary/10"
                    }`}
                    asChild
                  >
                    <Link href={plan.name === "Free" ? "/transcribe" : "/pro"}>
                      {plan.cta}
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
