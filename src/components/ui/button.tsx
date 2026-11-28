import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import Link from "next/link";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-none border font-mono text-[0.7rem] font-medium tracking-[0.16em] uppercase transition-all duration-200 outline-none focus-visible:ring-4 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "border-foreground/15 bg-foreground text-background hover:border-primary hover:bg-primary hover:text-primary-foreground",
        secondary:
          "border-border bg-secondary/70 text-secondary-foreground hover:border-foreground/40 hover:bg-secondary",
        outline:
          "border-border bg-transparent text-foreground hover:border-foreground/50 hover:bg-foreground hover:text-background",
        ghost:
          "border-transparent bg-transparent text-muted-foreground hover:text-foreground",
        link: "rounded-none border-transparent px-0 text-foreground underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-4",
        sm: "h-8 px-3.5 text-[0.66rem]",
        lg: "h-11 px-6",
        icon: "size-8 rounded-none px-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants>;

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, type = "button", ...props }, ref) => {
    return (
      <button
        ref={ref}
        type={type}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      />
    );
  },
);

Button.displayName = "Button";

type ButtonLinkProps = React.ComponentProps<typeof Link> &
  VariantProps<typeof buttonVariants> & {
    className?: string;
  };

function ButtonLink({
  className,
  variant,
  size,
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { Button, ButtonLink, buttonVariants };
