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
      viewport={{ once: true, margin: '-80px' }}
      className="py-20 lg:py-24"
    >
      <div className="content-max">
        <div className="flex flex-wrap justify-center gap-x-12 gap-y-8 lg:gap-x-16 lg:gap-y-10">
          {badges.map((badge) => (
            <motion.div
              key={badge.label}
              variants={item}
              className="flex flex-col items-center gap-3 group"
            >
              <div className="w-[4.25rem] h-[4.25rem] lg:w-[4.5rem] lg:h-[4.5rem] rounded-full bg-surface/95 border border-primary/[0.12] flex items-center justify-center shadow-soft group-hover:border-primary/25 group-hover:shadow-medium transition-all duration-300">
                <badge.icon className="w-6 h-6 lg:w-[1.375rem] lg:h-[1.375rem] text-primary" strokeWidth={1.6} />
              </div>
              <span className="text-[0.875rem] font-medium text-text-secondary tracking-tight">{badge.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
