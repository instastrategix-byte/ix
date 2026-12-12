import { forwardRef } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "outline" | "inverse" | "outline-inverse";
type Size = "sm" | "md" | "lg";

/*
 * Each variant owns its full state set, so callers never override colours
 * with className. Hover fills are solid colours (no opacity), so nothing
 * behind the button shows through and the change is clearly visible.
 * "inverse" variants are for buttons on a foreground-coloured panel (CTA).
 * Every variant except ghost carries the brand border (#4082A8, see
 * --btn-border in globals.css).
 */
const variants: Record<Variant, string> = {
  primary:
    "btn-corners [--corner:0.75] border border-btn-border bg-foreground text-background shadow-soft hover:bg-primary-hover hover:shadow-glow active:shadow-soft",
  secondary:
    "btn-corners [--corner:0.35] border border-btn-border bg-muted text-foreground hover:bg-tint",
  ghost: "text-foreground hover:bg-muted active:bg-muted/80",
  outline:
    "btn-corners [--corner:0.4] border border-btn-border bg-transparent text-foreground hover:bg-muted",
  inverse:
    "btn-corners [--corner:0.6] border border-btn-border bg-background text-foreground shadow-soft hover:bg-inverse-hover hover:shadow-glow",
  "outline-inverse":
    "border border-btn-border bg-transparent text-background hover:bg-background/10",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-6 text-sm",
  lg: "h-14 px-8 text-base",
};

/*
 * The button itself never moves on hover. A hover lift (translate) used to
 * shift the button out from under a cursor resting on its edge, dropping
 * :hover and making it flicker. Feedback is colour, border and shadow over
 * 200ms; only the trailing arrow icon moves (see .btn in globals.css).
 */
const base =
  "btn inline-flex cursor-pointer select-none items-center justify-center gap-2 rounded-full font-medium transition-[background-color,border-color,color,box-shadow] duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50";

type BaseProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
};

type ButtonAsButton = BaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type ButtonAsLink = BaseProps &
  Omit<React.ComponentProps<typeof Link>, "className"> & { href: string };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "md", className, ...props }, ref) => {
    const classes = cn(base, variants[variant], sizes[size], className);

    if ("href" in props && props.href !== undefined) {
      const { href, ...rest } = props as ButtonAsLink;
      return (
        <Link href={href} className={classes} {...rest} />
      );
    }

    return (
      <button ref={ref} className={classes} {...(props as ButtonAsButton)} />
    );
  }
);

Button.displayName = "Button";
