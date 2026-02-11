'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="content-max py-16 lg:py-24 xl:py-30">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 xl:gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="order-2 lg:order-1"
          >
            <div className="glass-card p-10 lg:p-12 xl:p-14 rounded-maahaar-xl shadow-medium border border-white/40">
              <h1 className="font-heading text-hero font-bold text-primary">
                Maahaar
              </h1>
              <p className="mt-5 text-[1.25rem] lg:text-[1.5rem] text-text-secondary font-medium tracking-[0.12em] uppercase">
                Home-Cooked Delivery
              </p>
              <p className="mt-7 text-body-lg text-text-muted max-w-lg leading-relaxed">
                Fresh batches from trusted home cooks. Every dish inspected. Hygienic. Accountable.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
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
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 lg:order-2 relative aspect-[4/3] lg:aspect-[1.05] rounded-maahaar-xl overflow-hidden shadow-elevated"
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
