"use client";

import { useRef, useState } from "react";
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
import { BillingSwitch } from "@/components/ui/billing-switch";
import { Badge } from "@/components/ui/badge";
import { useSession } from "next-auth/react";

export function PricingSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">(
    "monthly"
  );

  const allFeatures = [
    { key: "single_video", text: "Unlimited single video transcriptions" },
    { key: "accuracy", text: "High accuracy with timestamps" },
    { key: "unlimited_videos", text: "Unlimited videos" },
    { key: "playlist_channel", text: "Playlist & channel transcriptions" },
    {
      key: "advanced_export",
      text: "All export formats (incl. VTT, JSON, PDF)",
    },
    // { key: "api_access", text: "API access" },
    { key: "ai_tools", text: "AI editing tools" },
    { key: "priority_support", text: "Priority support" },
    { key: "lifetime", text: "Lifetime access & updates" },
  ];

  const plans = [
    {
      name: "Free",
      description: "Perfect for individual creators and casual users.",
      price: 0,
      includedFeatureKeys: [
        "single_video",
        "accuracy",
        "email_support",
        "unlimited_videos",
        "basic_editing",
      ],
      cta: "Try It Now",
      popular: false,
    },
    {
      name: "Pro",
      description: "For power users who need advanced features.",
      price: 4.99,
      yearlyDiscountPercentage: 30,
      includedFeatureKeys: [
        "single_video",
        "accuracy",
        "email_support",
        "unlimited_videos",
        "basic_editing",
        "playlist_channel",
        "advanced_export",
        "api_access",
        "batch_processing",
        "ai_tools",
        "priority_support",
      ],
      cta: "Upgrade to Pro",
      popular: true,
    },
    {
      name: "Lifetime",
      description: "One-time purchase for lifetime access.",
      price: 99.99,
      includedFeatureKeys: [
        "single_video",
        "accuracy",
        "email_support",
        "unlimited_videos",
        "basic_editing",
        "playlist_channel",
        "advanced_export",
        "api_access",
        "batch_processing",
        "ai_tools",
        "priority_support",
        "lifetime",
      ],
      cta: "Get Lifetime Access",
      popular: false,
    },
  ];

  const proPlan = plans.find((p) => p.name === "Pro");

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

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 20 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex items-center justify-center gap-4 mt-12"
        >
          <BillingSwitch
            billingCycle={billingCycle}
            onBillingCycleChange={setBillingCycle}
            yearlyDiscountPercentage={proPlan?.yearlyDiscountPercentage || 0}
          />
        </motion.div>

        <div className="mt-12 grid gap-8 md:grid-cols-3 max-w-7xl mx-auto">
          {plans.map((plan, index) => {
            const yearlyPricePerMonth =
              (plan.price *
                12 *
                (1 - (plan.yearlyDiscountPercentage || 0) / 100)) /
              12;
            return (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 20 }}
                transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
                className={`${
                  plan.popular ? "md:scale-105 z-10" : ""
                } flex flex-col`}
              >
                <Card
                  className={`flex flex-col h-full relative overflow-hidden rounded-2xl shadow-lg border transition-all duration-300 hover:shadow-primary/10 ${
                    plan.popular ? "border-primary" : "border-border"
                  }`}
                >
                  {plan.popular && (
                    <div className="absolute -right-12 top-6 rotate-45 bg-primary px-10 py-1 text-xs font-medium text-primary-foreground shadow-lg">
                      <Star className="inline-block mr-1 h-4 w-4" /> Popular
                    </div>
                  )}
                  <CardHeader className="p-6 pb-2">
                    <div className="mb-4 flex items-center justify-between">
                      <h3 className="text-xl font-bold text-foreground">
                        {plan.name}
                      </h3>
                      <div className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                        {plan.name === "Free"
                          ? "Limited"
                          : plan.name === "Pro"
                          ? "Unlimited"
                          : "Lifetime"}
                      </div>
                    </div>
                    <div className="mb-2 flex items-baseline gap-1 flex-wrap items-center">
                      <span className="text-4xl font-bold text-foreground">
                        $
                        {plan.name === "Pro"
                          ? billingCycle === "monthly"
                            ? plan.price.toFixed(2)
                            : yearlyPricePerMonth.toFixed(2)
                          : plan.price.toFixed(2)}
                      </span>
                      <span className="text-sm text-muted-foreground">
                        {plan.name === "Free"
                          ? "forever"
                          : plan.name === "Pro"
                          ? "/month"
                          : "/lifetime"}
                      </span>
                      {plan.name === "Pro" && billingCycle === "yearly" && (
                        <span className="ml-2 text-xs text-primary font-semibold whitespace-nowrap">
                          Billed as ${(yearlyPricePerMonth * 12).toFixed(2)}
                          /year
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground min-h-[40px]">
                      {plan.description}
                    </p>
                  </CardHeader>
                  <CardContent className="p-6 pt-2 flex-grow">
                    <ul className="space-y-2 text-sm">
                      {allFeatures.map((feature) => (
                        <li key={feature.key} className="flex items-start">
                          {plan.includedFeatureKeys.includes(feature.key) ? (
                            <CheckCircle className="mr-2 h-4 w-4 text-primary mt-1 flex-shrink-0" />
                          ) : (
                            <X className="mr-2 h-4 w-4 text-muted-foreground mt-1 flex-shrink-0" />
                          )}
                          <span
                            className={
                              plan.includedFeatureKeys.includes(feature.key)
                                ? "text-foreground"
                                : "text-muted-foreground"
                            }
                          >
                            {feature.text}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardFooter className="p-6 pt-0 mt-0">
                    <Button
                      variant={plan.popular ? "default" : "outline"}
                      className={`w-full font-semibold text-base py-2.5 transition-all duration-300 ${
                        plan.popular
                          ? "hover:shadow-lg hover:shadow-primary/20"
                          : "hover:bg-primary/10"
                      }`}
                      asChild
                    >
                      <Link
                        href={
                          plan.name === "Free"
                            ? "/#hero"
                            : plan.name === "Pro"
                            ? "/pro"
                            : "/lifetime"
                        }
                      >
                        {plan.cta}
                      </Link>
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
