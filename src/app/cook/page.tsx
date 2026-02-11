'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Plus, Package, TrendingUp, AlertCircle } from 'lucide-react';
import { mockBatches } from '@/lib/mock-data';

export default function CookDashboardPage() {
  const pendingBatches = mockBatches.filter((b) => b.status === 'pending_inspection').length;
  const approvedBatches = mockBatches.filter((b) => b.status === 'approved').length;

  return (
    <div className="p-6 lg:p-12">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <h1 className="font-heading text-display-md font-bold text-text-primary">
            Cook Dashboard
          </h1>
          <Button asChild>
            <Link href="/cook/batches/new">
              <Plus className="w-4 h-4 mr-2" /> Create Batch
            </Link>
          </Button>
        </div>
        <div className="grid sm:grid-cols-3 gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card>
              <CardContent className="p-6 flex items-center gap-4">
                <div className="w-12 h-12 rounded-maahaar-lg bg-primary/10 flex items-center justify-center">
                  <Package className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-text-muted">Active Batches</p>
                  <p className="text-2xl font-heading font-bold text-text-primary">{approvedBatches}</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card>
              <CardContent className="p-6 flex items-center gap-4">
                <div className="w-12 h-12 rounded-maahaar-lg bg-amber-500/10 flex items-center justify-center">
                  <AlertCircle className="w-6 h-6 text-amber-600" />
                </div>
                <div>
                  <p className="text-sm text-text-muted">Pending Inspection</p>
                  <p className="text-2xl font-heading font-bold text-text-primary">{pendingBatches}</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card>
              <CardContent className="p-6 flex items-center gap-4">
                <div className="w-12 h-12 rounded-maahaar-lg bg-green-500/10 flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-text-muted">This Month</p>
                  <p className="text-2xl font-heading font-bold text-text-primary">₹4,200</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card>
            <CardContent className="p-6">
              <h2 className="font-heading text-lg font-semibold text-text-primary mb-4">Recent Batches</h2>
              <ul className="space-y-3">
                {mockBatches.slice(0, 4).map((b) => (
                  <li
                    key={b.id}
                    className="flex items-center justify-between py-3 border-b border-primary/5 last:border-0"
                  >
                    <span className="font-medium text-text-primary">{b.dishName}</span>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        b.status === 'approved'
                          ? 'bg-green-100 text-green-800'
                          : b.status === 'pending_inspection'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {b.status.replace('_', ' ')}
                    </span>
                  </li>
                ))}
              </ul>
              <Button variant="secondary" className="mt-4" asChild>
                <Link href="/cook/batches">View All</Link>
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
