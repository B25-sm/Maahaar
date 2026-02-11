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
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="font-heading text-xl font-bold text-text-onPrimary tracking-tight">
            Maahaar
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'text-sm font-medium text-text-onPrimary/90 hover:text-text-onPrimary transition-colors',
                pathname === link.href && 'text-text-onPrimary font-semibold'
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/customer/cart" className="relative inline-flex items-center justify-center w-10 h-10 rounded-maahaar text-text-onPrimary hover:bg-white/10 transition-colors">
            <ShoppingCart className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] rounded-full bg-surface text-primary text-xs font-bold flex items-center justify-center px-1">
                {cartCount}
              </span>
            )}
          </Link>
          <Button
            variant="secondary"
            size="sm"
            className="border-text-onPrimary/50 text-text-onPrimary hover:bg-white/10"
            asChild
          >
            <Link href="/login">Login</Link>
          </Button>
          <Button
            size="sm"
            className="bg-surface text-primary hover:bg-surface/90"
            asChild
          >
            <Link href="/customer/menu">Order Now</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
