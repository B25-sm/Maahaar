'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ChefHat } from 'lucide-react';

export function ContributeCard() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="fixed bottom-6 left-6 z-40 hidden lg:block"
    >
      <Link
        href="/cook"
        className="flex items-center gap-3 rounded-maahaar-xl bg-primary px-6 py-4 shadow-elevated text-text-onPrimary hover:bg-primary-hover transition-colors"
      >
        <ChefHat className="w-6 h-6" />
        <div>
          <p className="font-semibold">Contribute</p>
          <p className="text-sm opacity-90">Become a Home Cook</p>
        </div>
      </Link>
    </motion.div>
  );
}
