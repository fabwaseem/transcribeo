"use client";

import { Badge } from "@/components/ui/badge";

interface BillingSwitchProps {
  billingCycle: "monthly" | "yearly";
  onBillingCycleChange: (cycle: "monthly" | "yearly") => void;
  yearlyDiscountPercentage: number;
}

export function BillingSwitch({
  billingCycle,
  onBillingCycleChange,
  yearlyDiscountPercentage,
}: BillingSwitchProps) {
  const toggleBillingCycle = () => {
    onBillingCycleChange(billingCycle === "monthly" ? "yearly" : "monthly");
  };

  return (
    <div
      className="relative flex items-center w-64 h-14 bg-muted/70 rounded-full p-1.5 cursor-pointer"
      onClick={toggleBillingCycle}
    >
      <div
        className={`cursor-pointer absolute top-1.5 left-1.5 w-[calc(50%-0.375rem)] h-[calc(100%-0.75rem)] bg-background shadow-md rounded-full transition-transform duration-300 ease-in-out ${
          billingCycle === "yearly" ? "translate-x-full" : ""
        }`}
      />
      <div className="relative flex-1 text-center z-10 cursor-pointer">
        <button
          className={`w-full h-full rounded-full font-semibold transition-colors cursor-pointer ${
            billingCycle === "monthly"
              ? "text-foreground"
              : "text-muted-foreground"
          }`}
        >
          Monthly
        </button>
      </div>
      <div className="relative flex-1 text-center z-10">
        <button
          className={`w-full h-full rounded-full font-semibold transition-colors cursor-pointer ${
            billingCycle === "yearly"
              ? "text-foreground"
              : "text-muted-foreground"
          }`}
        >
          Yearly
        </button>
      </div>
      <Badge
        variant="outline"
        className="absolute -top-3 -right-5 bg-background text-primary border-primary transform rotate-12"
      >
        Save {yearlyDiscountPercentage}%
      </Badge>
    </div>
  );
}
