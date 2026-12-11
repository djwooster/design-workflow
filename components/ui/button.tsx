import Link from "next/link";
import type { ButtonHTMLAttributes, ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "secondary" | "ghost";

const base =
  "focus-ring inline-flex h-8 items-center justify-center gap-1.5 rounded-md px-3 text-body font-medium transition-colors duration-150 ease-out cursor-pointer disabled:cursor-not-allowed disabled:opacity-50";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-accent text-accent-fg hover:bg-accent-hover",
  secondary: "border border-border bg-surface text-text-primary hover:border-border-strong hover:bg-surface-subtle",
  ghost: "text-text-secondary hover:bg-surface-subtle hover:text-text-primary",
};

/** Icon-only ghost buttons are square. */
const iconOnly = "w-8 px-0";

export function buttonClass(variant: ButtonVariant = "secondary", icon = false, className?: string) {
  return cn(base, variants[variant], icon && iconOnly, className);
}

export function Button({
  variant = "secondary",
  icon = false,
  className,
  type = "button",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: ButtonVariant; icon?: boolean }) {
  return <button type={type} className={buttonClass(variant, icon, className)} {...props} />;
}

export function ButtonLink({
  variant = "secondary",
  icon = false,
  className,
  children,
  ...props
}: ComponentProps<typeof Link> & { variant?: ButtonVariant; icon?: boolean; children: ReactNode }) {
  return (
    <Link className={buttonClass(variant, icon, className)} {...props}>
      {children}
    </Link>
  );
}

/** Inline text link in accent. */
export function TextLink({ className, ...props }: ComponentProps<typeof Link>) {
  return (
    <Link
      className={cn(
        "focus-ring rounded-sm font-medium text-accent underline-offset-2 transition-colors duration-150 ease-out hover:text-accent-hover hover:underline",
        className,
      )}
      {...props}
    />
  );
}
