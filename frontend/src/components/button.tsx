import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const button = cva("inline-flex items-center justify-center gap-2 rounded-full text-sm font-medium transition-[background-color,border-color,filter] duration-150 select-none", {
  variants: {
    variant: {
      primary: "bg-accent text-bg hover:brightness-110",
      secondary: "border border-line bg-bg-2 text-fg hover:border-line-strong hover:bg-surface",
      ghost: "text-muted hover:bg-surface hover:text-fg",
    },
    size: { md: "min-h-11 px-4", lg: "min-h-12 px-6 text-base" },
  },
  defaultVariants: { variant: "primary", size: "md" },
});

type Style = VariantProps<typeof button> & { className?: string };

export function Button({ variant, size, className, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & Style) {
  return <button type="button" className={cn(button({ variant, size }), className)} {...props} />;
}

export function LinkButton({ href, variant, size = "lg", className, arrow, children }: Style & { href: string; arrow?: boolean; children: React.ReactNode }) {
  return (
    <Link href={href} className={cn(button({ variant, size }), "group", className)}>
      {children}
      {arrow && <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />}
    </Link>
  );
}
