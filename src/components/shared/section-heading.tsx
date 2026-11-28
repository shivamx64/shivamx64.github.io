import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  /** Mono index, e.g. "01". */
  index?: string;
  /** Mono section label shown next to the index. */
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  /** Right-aligned element in the label rail (usually a link). */
  action?: React.ReactNode;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  action,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <header
      className={cn(
        "space-y-7",
        align === "center" && "mx-auto max-w-3xl text-center",
        className,
      )}
    >
      <div
        className={cn(
          "flex items-center gap-4",
          align === "center" && "justify-center",
        )}
      >
        {index ? (
          <span className="eyebrow text-foreground/75">{index}</span>
        ) : null}
        {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
        {align === "left" ? (
          <span aria-hidden="true" className="h-px flex-1 bg-border/80" />
        ) : null}
        {action ? (
          <span className="shrink-0">{action}</span>
        ) : null}
      </div>

      <div
        className={cn(
          "grid gap-x-10 gap-y-4",
          description ? "lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:items-end" : "",
          align === "center" && "!grid-cols-1",
        )}
      >
        <h2 className="font-heading text-[clamp(1.9rem,3.6vw,2.9rem)] leading-[1.06] font-normal tracking-[-0.015em] text-balance text-foreground">
          {title}
        </h2>
        {description ? (
          <p className="max-w-xl text-[0.95rem] leading-7 text-muted-foreground">
            {description}
          </p>
        ) : null}
      </div>
    </header>
  );
}
