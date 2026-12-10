import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

// The redesign button (PROMPTS.md Prompt 1), reading the new palette tokens. Two shapes share one
// look: <Button> for actions and <LinkButton> for navigation. Variants: primary (blue), dark
// (navy, same in both themes), secondary (bordered), help (amber, reserved for "I'm lost" and warm
// states), ghost. Every size keeps a 44px minimum touch target.

type Variant = "primary" | "dark" | "secondary" | "help" | "ghost";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-14 font-semibold transition-colors " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary " +
  "focus-visible:ring-offset-2 focus-visible:ring-offset-bg " +
  "disabled:pointer-events-none disabled:opacity-50";

const sizes: Record<Size, string> = {
  md: "min-h-11 px-4 text-sm",
  lg: "min-h-12 px-6 text-base",
};

const variants: Record<Variant, string> = {
  primary: "bg-primary text-on-primary hover:bg-primary-hover",
  dark: "bg-ink-panel text-on-primary hover:opacity-90",
  secondary: "border border-line bg-surface text-ink hover:bg-surface-sunken",
  help: "bg-help text-on-help hover:brightness-95",
  ghost: "text-ink hover:bg-surface-sunken",
};

export function buttonClass(variant: Variant = "primary", size: Size = "md", className = "") {
  return `${base} ${sizes[size]} ${variants[variant]} ${className}`;
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
};

export function Button({ variant, size, className, type, ...props }: ButtonProps) {
  return (
    <button type={type ?? "button"} className={buttonClass(variant, size, className)} {...props} />
  );
}

type LinkButtonProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  href: string;
  variant?: Variant;
  size?: Size;
  children: ReactNode;
};

export function LinkButton({
  href,
  variant,
  size,
  className,
  children,
  ...props
}: LinkButtonProps) {
  return (
    <Link href={href} className={buttonClass(variant, size, className)} {...props}>
      {children}
    </Link>
  );
}
