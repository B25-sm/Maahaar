'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useCartStore } from '@/store/useCartStore';
import { ShoppingCart } from 'lucide-react';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/#how-it-works', label: 'How it Works' },
  { href: '/customer/menu', label: 'Menu' },
  { href: '/#contact', label: 'Contact' },
];

export function Header() {
  const pathname = usePathname();
  const cartCount = useCartStore((s) => s.items.length);

  return (
    <header className="sticky top-0 z-50 w-full bg-primary border-b border-primary/20 shadow-soft pattern-texture">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 py-1">
          <span className="font-heading text-[1.25rem] font-bold text-text-onPrimary tracking-[-0.02em]">
            Maahaar
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'text-[0.9375rem] font-medium text-text-onPrimary/88 hover:text-text-onPrimary transition-colors duration-200',
                pathname === link.href && 'text-text-onPrimary font-semibold'
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/customer/cart" className="relative inline-flex items-center justify-center w-11 h-11 rounded-maahaar text-text-onPrimary hover:bg-white/10 transition-colors duration-200">
            <ShoppingCart className="w-5 h-5" strokeWidth={1.75} />
            {cartCount > 0 && (
              <span className="absolute top-1 right-1 min-w-[20px] h-5 rounded-full bg-surface text-primary text-[0.75rem] font-semibold flex items-center justify-center px-1.5">
                {cartCount}
              </span>
            )}
          </Link>
          <Button
            variant="secondary"
            size="sm"
            className="border-text-onPrimary/40 text-text-onPrimary hover:bg-white/10 hover:border-text-onPrimary/60"
            asChild
          >
            <Link href="/login">Login</Link>
          </Button>
          <Button
            size="sm"
            className="bg-surface text-primary hover:bg-white hover:shadow-medium"
            asChild
          >
            <Link href="/customer/menu">Order Now</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
