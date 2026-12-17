"use strict";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/cn";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        default: "bg-accent text-[#070B14] hover:bg-accent/90",
        destructive: "bg-red-600 text-white hover:bg-red-600/90",
        outline: "border border-border bg-transparent text-text hover:bg-surface hover:border-accent/40",
        secondary: "bg-surface text-text hover:bg-surface/80 border border-border",
        ghost: "text-muted hover:bg-surface hover:text-text",
        link: "text-accent underline-offset-4 hover:underline",
        // Variantes spécifiques Citadelle
        shimmer:
          "relative overflow-hidden bg-accent text-[#070B14] font-semibold border border-accent/40 hover:bg-accent/90 shadow-[0_0_20px_rgba(212,160,23,0.18)]",
        pulsating:
          "relative overflow-hidden bg-accent text-[#070B14] font-semibold animate-pulse shadow-[0_0_20px_rgba(212,160,23,0.4)] hover:shadow-[0_0_30px_rgba(212,160,23,0.6)]",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        {...props}
        className={buttonVariants({ variant, size, className })}
        ref={ref}
      />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
