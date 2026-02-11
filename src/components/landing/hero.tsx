'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="order-2 lg:order-1"
          >
            <div className="glass-card p-8 lg:p-10 rounded-maahaar-xl bg-surface/90 backdrop-blur-maahaar shadow-medium border border-primary/5">
              <h1 className="font-heading text-hero font-bold text-primary tracking-tight">
                Maahaar
              </h1>
              <p className="mt-4 text-xl lg:text-2xl text-text-secondary font-medium tracking-wide" style={{ letterSpacing: '0.08em' }}>
                Home-Cooked Delivery
              </p>
              <p className="mt-6 text-text-muted max-w-md">
                Fresh batches from trusted home cooks. Every dish inspected. Hygienic. Accountable.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button size="lg" asChild>
                  <Link href="/customer/menu">Order Now</Link>
                </Button>
                <Button variant="secondary" size="lg" asChild>
                  <Link href="/#how-it-works">How it Works</Link>
                </Button>
                <Button variant="ghost" size="lg" asChild>
                  <Link href="/cook">Become a Cook</Link>
                </Button>
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 lg:order-2 relative aspect-[4/3] lg:aspect-square rounded-maahaar-xl overflow-hidden shadow-elevated"
          >
            <Image
              src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80"
              alt="Home-cooked curry and rice"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
