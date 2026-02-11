'use client';

import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Users, Package, ClipboardCheck, Truck } from 'lucide-react';

const stats = [
  { label: 'Total Cooks', value: '24', icon: Users },
  { label: 'Active Batches', value: '48', icon: Package },
  { label: 'Pending Inspections', value: '5', icon: ClipboardCheck },
  { label: 'Active Deliveries', value: '12', icon: Truck },
];

export default function AdminPage() {
  return (
    <div className="p-6 lg:p-12">
      <div className="max-w-5xl mx-auto">
        <h1 className="font-heading text-display-md font-bold text-text-primary mb-2">Admin Dashboard</h1>
        <p className="text-text-muted mb-8">System overview and management.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Card>
                <CardContent className="p-6 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-maahaar-lg bg-primary/10 flex items-center justify-center">
                    <stat.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-text-muted">{stat.label}</p>
                    <p className="text-2xl font-heading font-bold text-text-primary">{stat.value}</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
