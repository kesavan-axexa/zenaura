import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

const control = "w-full border-b border-ink/40 bg-transparent py-3 text-[1.125rem] transition-colors hover:border-ink focus:border-pine focus-visible:outline-offset-2 aria-invalid:border-[#8c2f1b]";

interface FieldProps {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  className?: string;
}

function FieldShell({ id, label, hint, error, className, children }: FieldProps & { children: ReactNode }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="text-[0.95rem] text-muted">
        {label}
        {hint && <span> ({hint})</span>}
      </label>
      {children}
      {error && <p id={`${id}-error`} className="mt-2 text-[0.95rem] text-[#8c2f1b]">{error}</p>}
    </div>
  );
}

const aria = (id: string, error?: string) => ({ id, name: id, "aria-invalid": error ? true : undefined, "aria-describedby": error ? `${id}-error` : undefined });

export function TextField({ id, label, hint, error, className, ...props }: FieldProps & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <FieldShell {...{ id, label, hint, error, className }}>
      <input {...aria(id, error)} className={control} {...props} />
    </FieldShell>
  );
}

export function TextAreaField({ id, label, hint, error, className, ...props }: FieldProps & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <FieldShell {...{ id, label, hint, error, className }}>
      <textarea {...aria(id, error)} rows={5} className={cn(control, "resize-y")} {...props} />
    </FieldShell>
  );
}

export function SelectField({ id, label, hint, error, className, children, ...props }: FieldProps & SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <FieldShell {...{ id, label, hint, error, className }}>
      <select {...aria(id, error)} className={cn(control, "h-[3.25rem]")} {...props}>
        {children}
      </select>
    </FieldShell>
  );
}
