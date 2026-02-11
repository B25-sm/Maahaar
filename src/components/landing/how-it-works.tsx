'use client';

import { motion } from 'framer-motion';
import { MapPin, ClipboardCheck, Truck, Utensils } from 'lucide-react';

const steps = [
  {
    icon: MapPin,
    title: 'Select Location',
    description: 'Enter your area to see available home cooks and their fresh batches.',
  },
  {
    icon: ClipboardCheck,
    title: 'Inspected Batches',
    description: 'Every batch is inspected before going live. Only approved food reaches you.',
  },
  {
    icon: Utensils,
    title: 'Choose & Order',
    description: 'Browse by Sattva/Rajas/Tamas, spice level, and dietary preferences.',
  },
  {
    icon: Truck,
    title: 'Delivered Fresh',
    description: 'Hyperlocal delivery. Your food arrives fresh, traceable to cook and inspector.',
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-16 lg:py-24 bg-surface/50 rounded-maahaar-xl mx-4 lg:mx-6">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="font-heading text-display-lg font-bold text-text-primary">
            How it Works
          </h2>
          <p className="mt-4 text-text-muted max-w-2xl mx-auto">
            From cook to your plate—batch-based, accountable, and transparent.
          </p>
        </motion.div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative"
            >
              <div className="rounded-maahaar-xl bg-surface p-6 shadow-soft border border-primary/5 h-full">
                <div className="w-12 h-12 rounded-maahaar-lg bg-primary/10 flex items-center justify-center mb-4">
                  <step.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-heading text-lg font-semibold text-text-primary">{step.title}</h3>
                <p className="mt-2 text-sm text-text-muted">{step.description}</p>
              </div>
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-primary/20" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
