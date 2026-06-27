import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  label?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center" | "right";
  light?: boolean;
  className?: string;
}

export function SectionHeading({
  label,
  title,
  subtitle,
  align = "center",
  light = false,
  className,
}: SectionHeadingProps) {
  const alignClass = {
    left: "text-left",
    center: "text-center",
    right: "text-right",
  }[align];

  return (
    <div className={cn("space-y-4", alignClass, className)}>
      {label && (
        <span
          className={cn(
            "inline-block text-xs font-semibold tracking-[0.2em] uppercase",
            light ? "text-yen-gold" : "text-yen-jade"
          )}
        >
          {label}
        </span>
      )}
      <h2
        className={cn(
          "font-display font-bold leading-tight",
          "text-3xl sm:text-4xl lg:text-5xl",
          light ? "text-yen-ivory" : "text-yen-ink"
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "text-base sm:text-lg max-w-2xl leading-relaxed",
            align === "center" && "mx-auto",
            light ? "text-yen-ivory/70" : "text-yen-ink/70"
          )}
        >
          {subtitle}
        </p>
      )}
      <div
        className={cn(
          "yen-gold-line w-16 h-px mt-2",
          align === "center" && "mx-auto",
          align === "right" && "ml-auto"
        )}
      />
    </div>
  );
}
