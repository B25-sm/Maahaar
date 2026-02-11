'use client';

import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center whitespace-nowrap font-medium rounded-maahaar-lg transition-all duration-200 ease-out active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        primary: 'bg-primary hover:bg-primary-hover text-text-onPrimary shadow-soft hover:shadow-medium border border-primary/20',
        secondary: 'bg-transparent border-[1.5px] border-primary/60 text-primary hover:bg-primary/[0.06] hover:border-primary/80',
        ghost: 'bg-transparent text-primary hover:bg-primary/[0.08]',
        link: 'underline-offset-4 hover:underline text-primary',
      },
      size: {
        sm: 'h-10 px-5 text-[0.9375rem]',
        md: 'h-12 px-7 text-[1rem]',
        lg: 'h-14 px-9 text-[1.0625rem]',
        icon: 'h-11 w-11',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';

export { Button, buttonVariants };
