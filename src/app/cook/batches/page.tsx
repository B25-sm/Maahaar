'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Plus } from 'lucide-react';
import { mockBatches } from '@/lib/mock-data';

export default function CookBatchesPage() {
  return (
    <div className="p-6 lg:p-12">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <h1 className="font-heading text-display-md font-bold text-text-primary">Batches</h1>
          <Button asChild>
            <Link href="/cook/batches/new">
              <Plus className="w-4 h-4 mr-2" /> Create Batch
            </Link>
          </Button>
        </div>
        <div className="space-y-4">
          {mockBatches.map((batch, i) => (
            <motion.div
              key={batch.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Card>
                <CardContent className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="font-heading text-lg font-semibold text-text-primary">{batch.dishName}</h3>
                    <p className="text-sm text-text-muted mt-1">
                      {batch.availableQty}/{batch.quantity} available • Expires{' '}
                      {new Date(batch.expiresAt).toLocaleDateString()}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 px-3 py-1 rounded-full text-sm font-medium ${
                      batch.status === 'approved'
                        ? 'bg-green-100 text-green-800'
                        : batch.status === 'pending_inspection'
                        ? 'bg-amber-100 text-amber-800'
                        : batch.status === 'rejected'
                        ? 'bg-red-100 text-red-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    {batch.status.replace('_', ' ')}
                  </span>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
