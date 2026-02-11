import * as React from 'react';
import { cn } from '@/lib/utils';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          'flex w-full rounded-maahaar-lg border border-primary/[0.15] bg-surface px-4 py-3.5 text-text-primary text-[0.9375rem]',
          'placeholder:text-text-muted/80 focus:outline-none focus:ring-2 focus:ring-primary/25 focus:border-primary/50',
          'transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-50',
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Input.displayName = 'Input';

export { Input };
