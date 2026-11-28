import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-none border px-2 py-1 font-mono text-[0.66rem] tracking-[0.14em] uppercase",
  {
    variants: {
      variant: {
        default: "border-border bg-muted/60 text-muted-foreground",
        outline: "border-border text-muted-foreground",
        accent: "border-emerald-600/30 bg-emerald-600/10 text-emerald-700 dark:text-emerald-300",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

type BadgeProps = React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants>;

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}
