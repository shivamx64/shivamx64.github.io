import { cn } from "@/lib/utils";

type ProjectStatusProps = {
  status: string;
  className?: string;
};

/** Free-form MDX status rendered as a mono readout with a live-state marker. */
export function ProjectStatus({ status, className }: ProjectStatusProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 font-mono text-[0.66rem] tracking-[0.16em] uppercase",
        statusTone(status),
        className,
      )}
    >
      <span aria-hidden="true" className="size-1.5 bg-current" />
      {status}
    </span>
  );
}

function statusTone(status: string) {
  const value = status.toLowerCase();

  if (
    value.includes("live") ||
    value.includes("active") ||
    value.includes("progress") ||
    value.includes("shipping")
  ) {
    return "text-emerald-700 dark:text-emerald-300";
  }

  if (value.includes("planning") || value.includes("draft")) {
    return "text-amber-700 dark:text-amber-300";
  }

  return "text-muted-foreground";
}
