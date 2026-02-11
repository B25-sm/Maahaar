'use client';

import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { TrendingUp, Calendar } from 'lucide-react';

export default function CookEarningsPage() {
  return (
    <div className="p-6 lg:p-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="font-heading text-display-md font-bold text-text-primary mb-8">Earnings</h1>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid sm:grid-cols-2 gap-6"
        >
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <TrendingUp className="w-8 h-8 text-primary" />
                <span className="text-sm text-text-muted">This Month</span>
              </div>
              <p className="text-3xl font-heading font-bold text-text-primary">₹4,200</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <Calendar className="w-8 h-8 text-primary" />
                <span className="text-sm text-text-muted">Last Month</span>
              </div>
              <p className="text-3xl font-heading font-bold text-text-primary">₹3,850</p>
            </CardContent>
          </Card>
        </motion.div>
        <div className="mt-8 rounded-maahaar-xl bg-surface/50 p-8 text-center text-text-muted">
          <p>Detailed analytics coming soon.</p>
        </div>
      </div>
    </div>
  );
}
