'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Check, X, Upload } from 'lucide-react';

const mockPending = [
  { id: 'B-101', dishName: 'Rajma Chawal', cookName: 'Mrs. Gupta', quantity: 15, submittedAt: '2025-02-12T09:00:00Z' },
  { id: 'B-102', dishName: 'Kadhi', cookName: 'Mr. Singh', quantity: 20, submittedAt: '2025-02-12T08:30:00Z' },
];

export default function InspectorPage() {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <div className="p-6 lg:p-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="font-heading text-display-md font-bold text-text-primary mb-2">Inspector Panel</h1>
        <p className="text-text-muted mb-8">Review and approve pending food batches.</p>
        <div className="space-y-4">
          {mockPending.map((batch, i) => (
            <motion.div
              key={batch.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Card>
                <CardContent className="p-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h3 className="font-heading text-lg font-semibold text-text-primary">{batch.dishName}</h3>
                      <p className="text-sm text-text-muted">Batch {batch.id} • {batch.cookName}</p>
                      <p className="text-sm text-text-muted mt-1">{batch.quantity} portions</p>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => setSelected(batch.id)}
                      >
                        <Upload className="w-4 h-4 mr-1" /> Upload Proof
                      </Button>
                      <Button size="sm" className="bg-green-600 hover:bg-green-700">
                        <Check className="w-4 h-4 mr-1" /> Approve
                      </Button>
                      <Button variant="secondary" size="sm" className="text-red-600 border-red-200 hover:bg-red-50">
                        <X className="w-4 h-4 mr-1" /> Reject
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
        {mockPending.length === 0 && (
          <div className="rounded-maahaar-xl bg-surface p-12 text-center text-text-muted">
            No pending inspections.
          </div>
        )}
      </div>
    </div>
  );
}
