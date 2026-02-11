'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ChefHat } from 'lucide-react';

export function ContributeCard() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="fixed bottom-8 left-8 z-40 hidden lg:block"
    >
      <Link
        href="/cook"
        className="flex items-center gap-4 rounded-maahaar-xl bg-primary px-7 py-4 shadow-elevated text-text-onPrimary hover:bg-primary-hover hover:shadow-glow transition-all duration-200"
      >
        <ChefHat className="w-6 h-6" strokeWidth={1.6} />
        <div>
          <p className="font-semibold text-[0.9375rem]">Contribute</p>
          <p className="text-[0.8125rem] opacity-90">Become a Home Cook</p>
        </div>
      </Link>
    </motion.div>
  );
}
