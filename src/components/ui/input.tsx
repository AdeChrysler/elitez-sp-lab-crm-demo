import * as React from 'react';
import { cn } from '@/lib/utils';

export const fieldShell =
  'group/input-group relative flex w-full min-w-0 items-center rounded-field border border-field-border bg-elevated text-ink transition-[color,border-color,box-shadow] focus-within:border-accent focus-within:ring-3 focus-within:ring-accent/15 data-[invalid=true]:border-danger data-[invalid=true]:bg-danger-bg/40 data-[invalid=true]:ring-3 data-[invalid=true]:ring-danger/15';

export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement> & { invalid?: boolean }
>(({ className, invalid, ...props }, ref) => (
  <input
    ref={ref}
    aria-invalid={invalid || undefined}
    className={cn(
      'h-11 w-full min-w-0 rounded-field border border-field-border bg-elevated px-3.5 text-[15px] md:text-sm text-ink placeholder:text-muted-subtle transition-[color,border-color,box-shadow] focus:border-accent focus:outline-none focus:ring-3 focus:ring-accent/15 disabled:cursor-not-allowed disabled:opacity-50',
      invalid &&
        'border-danger bg-danger-bg/40 ring-3 ring-danger/15 focus:border-danger focus:ring-danger/20',
      className,
    )}
    {...props}
  />
));
Input.displayName = 'Input';

export const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(
      'w-full min-w-0 rounded-field border border-field-border bg-elevated px-3.5 py-2.5 text-sm leading-relaxed text-ink placeholder:text-muted-subtle transition-[color,border-color,box-shadow] focus:border-accent focus:outline-none focus:ring-3 focus:ring-accent/15 disabled:cursor-not-allowed disabled:opacity-50',
      className,
    )}
    {...props}
  />
));
Textarea.displayName = 'Textarea';

export function FieldLabel({
  htmlFor,
  children,
  optional,
  className,
}: {
  htmlFor?: string;
  children: React.ReactNode;
  optional?: boolean;
  className?: string;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className={cn('mb-1.5 flex items-baseline gap-1.5 text-sm font-medium text-ink', className)}
    >
      <span>{children}</span>
      {optional && <span className="font-normal text-muted">(optional)</span>}
    </label>
  );
}

export function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p role="alert" className="mt-1.5 text-[13px] font-medium text-danger-text">
      {message}
    </p>
  );
}
