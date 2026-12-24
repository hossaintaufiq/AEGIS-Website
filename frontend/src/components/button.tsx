import { forwardRef } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const button = cva("inline-flex items-center justify-center gap-2 rounded text-sm font-semibold transition-[filter,background-color] select-none", {
  variants: {
    variant: {
      primary: "bg-ink text-white hover:bg-ink-soft",
      amber: "bg-amber text-ink hover:brightness-95",
      outline: "border border-ink text-ink hover:bg-ink/5",
      ghost: "text-ink hover:bg-ink/5",
    },
    size: { md: "min-h-11 px-4", lg: "min-h-12 px-6" },
  },
  defaultVariants: { variant: "primary", size: "md" },
});

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof button> {
  asChild?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button({ className, variant, size, asChild, ...props }, ref) {
  const Comp = asChild ? Slot : "button";
  return <Comp ref={ref} className={cn(button({ variant, size }), className)} {...props} />;
});
