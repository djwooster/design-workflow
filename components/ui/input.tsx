import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes } from "react";
import { cn } from "@/lib/cn";
import { ChevronDownIcon } from "./icons";

const control =
  "h-8 w-full rounded-md border border-border bg-surface px-2.5 text-body text-text-primary placeholder:text-text-muted transition-colors duration-150 ease-out hover:border-border-strong focus:border-accent focus-ring disabled:cursor-not-allowed disabled:bg-surface-subtle disabled:text-text-muted";

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn(control, className)} {...props} />;
}

export function Select({ className, children, ...props }: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div className="relative">
      <select className={cn(control, "cursor-pointer appearance-none pr-8", className)} {...props}>
        {children}
      </select>
      <span className="pointer-events-none absolute inset-y-0 right-2.5 flex items-center text-text-muted">
        <ChevronDownIcon />
      </span>
    </div>
  );
}

export function Field({ label, hint, htmlFor, children }: { label: string; hint?: string; htmlFor: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={htmlFor} className="text-body-sm font-medium text-text-secondary">
        {label}
      </label>
      {children}
      {hint ? <p className="text-body-sm text-text-muted">{hint}</p> : null}
    </div>
  );
}
