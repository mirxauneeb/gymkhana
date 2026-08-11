import { Reveal } from "@/components/animations/Reveal";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  dark = true,
}: SectionHeadingProps) {
  return (
    <Reveal
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center"
      )}
    >
      <p className="eyebrow">{eyebrow}</p>
      <h2
        className={cn(
          "mt-4 font-display text-3xl leading-[1.15] sm:text-4xl lg:text-5xl",
          dark ? "text-cream-50" : "text-char-900"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-5 text-base leading-relaxed sm:text-lg",
            dark ? "text-cream-200/70" : "text-char-700"
          )}
        >
          {description}
        </p>
      )}
      <div
        className={cn(
          "divider-brass mt-7 w-24",
          align === "center" && "mx-auto"
        )}
      />
    </Reveal>
  );
}
