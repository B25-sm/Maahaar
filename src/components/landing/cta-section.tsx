'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export function CTASection() {
  return (
    <section id="contact" className="py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-maahaar-xl bg-primary p-8 lg:p-12 shadow-elevated relative overflow-hidden"
        >
          <div className="absolute inset-0 opacity-5 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjMpIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')]" />
          <div className="relative max-w-2xl">
            <h2 className="font-heading text-display-md font-bold text-text-onPrimary">
              Ready for home-cooked goodness?
            </h2>
            <p className="mt-4 text-text-onPrimary/90">
              Enter your area code to see what&apos;s cooking near you.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <Input
                placeholder="Enter pincode or area"
                className="bg-surface text-text-primary border-0 flex-1 max-w-xs"
              />
              <Button
                size="lg"
                className="bg-surface text-primary hover:bg-white shrink-0"
                asChild
              >
                <Link href="/customer/menu">Get Started</Link>
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
