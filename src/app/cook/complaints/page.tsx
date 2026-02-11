'use client';

import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';

export default function CookComplaintsPage() {
  return (
    <div className="p-6 lg:p-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="font-heading text-display-md font-bold text-text-primary mb-8">Complaint Log</h1>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card>
            <CardContent className="p-8 text-center text-text-muted">
              <p>No complaints logged.</p>
              <p className="text-sm mt-2">Complaints from customers will appear here.</p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
