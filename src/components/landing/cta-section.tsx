'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export function CTASection() {
  return (
    <section id="contact" className="section-padding">
      <div className="content-max">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-maahaar-xl bg-primary p-10 lg:p-14 xl:p-16 shadow-elevated relative overflow-hidden"
        >
          <div className="absolute inset-0 opacity-[0.06] bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjUpIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')]" />
          <div className="relative max-w-2xl">
            <h2 className="font-heading text-display-md font-bold text-text-onPrimary">
              Ready for home-cooked goodness?
            </h2>
            <p className="mt-5 text-[1.0625rem] text-text-onPrimary/92 leading-relaxed">
              Enter your area code to see what&apos;s cooking near you.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Input
                placeholder="Enter pincode or area"
                className="bg-surface/95 text-text-primary border-0 flex-1 max-w-xs h-12 text-base"
              />
              <Button
                size="lg"
                className="bg-surface text-primary hover:bg-white hover:shadow-medium shrink-0 h-12"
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
