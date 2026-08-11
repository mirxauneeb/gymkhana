import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline" | "ghost";
  className?: string;
  external?: boolean;
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
  external,
}: ButtonLinkProps) {
  const base =
    "group inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-full px-7 py-3 text-sm font-semibold tracking-wide transition-all duration-300";
  const styles = {
    primary:
      "bg-brass-400 text-char-950 hover:bg-brass-300 hover:shadow-glow",
    outline:
      "border border-cream-100/25 text-cream-100 hover:border-brass-400/70 hover:text-brass-300 hover:bg-cream-100/5",
    ghost: "text-cream-100 hover:text-brass-300",
  } as const;

  const cls = cn(base, styles[variant], className);
  const arrow = (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={cls}
        data-cursor="button"
      >
        {children}
        {arrow}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} data-cursor="button">
      {children}
      {arrow}
    </Link>
  );
}
