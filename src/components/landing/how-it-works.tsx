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
    <section id="how-it-works" className="section-padding">
      <div className="content-max">
        <div className="rounded-maahaar-xl bg-surface/40 px-6 lg:px-10 py-16 lg:py-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          className="text-center mb-16 lg:mb-20"
        >
          <h2 className="font-heading text-display-lg font-bold text-text-primary">
            How it Works
          </h2>
          <p className="mt-5 text-body-lg text-text-muted max-w-2xl mx-auto leading-relaxed">
            From cook to your plate—batch-based, accountable, and transparent.
          </p>
        </motion.div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="relative"
            >
              <div className="rounded-maahaar-xl bg-surface/95 p-7 lg:p-8 shadow-soft border border-primary/[0.06] h-full hover:shadow-medium transition-shadow duration-300">
                <div className="w-14 h-14 rounded-maahaar-lg bg-primary/[0.08] flex items-center justify-center mb-5">
                  <step.icon className="w-7 h-7 text-primary" strokeWidth={1.6} />
                </div>
                <h3 className="font-heading text-[1.125rem] font-semibold text-text-primary">{step.title}</h3>
                <p className="mt-3 text-[0.9375rem] text-text-muted leading-relaxed">{step.description}</p>
              </div>
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-[30%] -right-4 w-8 h-px bg-primary/15" />
              )}
            </motion.div>
          ))}
        </div>
        </div>
      </div>
    </section>
  );
}
