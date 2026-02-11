'use client';

import { motion } from 'framer-motion';
import { Shield, Sparkles, ClipboardCheck, Leaf, Clock, ChefHat, Building2, Camera } from 'lucide-react';

const badges = [
  { icon: Shield, label: 'Hygiene' },
  { icon: Sparkles, label: 'Quality' },
  { icon: ClipboardCheck, label: 'Inspected' },
  { icon: Leaf, label: 'Fresh' },
  { icon: Clock, label: 'On Time' },
  { icon: ChefHat, label: 'Home Cooked' },
  { icon: Building2, label: 'Accountable' },
  { icon: Camera, label: 'Traceable' },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.06 },
  },
};

const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0 },
};

export function TrustBadges() {
  return (
    <motion.section
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-50px' }}
      className="py-12 lg:py-16"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-wrap justify-center gap-6 lg:gap-10">
          {badges.map((badge) => (
            <motion.div
              key={badge.label}
              variants={item}
              className="flex flex-col items-center gap-2 group"
            >
              <div className="w-14 h-14 lg:w-16 lg:h-16 rounded-full bg-surface border-2 border-primary/20 flex items-center justify-center shadow-soft group-hover:border-primary/40 group-hover:shadow-medium transition-all duration-300">
                <badge.icon className="w-6 h-6 lg:w-7 lg:h-7 text-primary" strokeWidth={1.5} />
              </div>
              <span className="text-sm font-medium text-text-secondary">{badge.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
