'use client';

import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';

const mockHistory = [
  { id: 'B-100', dishName: 'Dal Makhani', cookName: 'Mrs. Sharma', status: 'approved', date: '2025-02-11' },
  { id: 'B-099', dishName: 'Palak Paneer', cookName: 'Mrs. Sharma', status: 'approved', date: '2025-02-10' },
];

export default function InspectorHistoryPage() {
  return (
    <div className="p-6 lg:p-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="font-heading text-display-md font-bold text-text-primary mb-8">Inspection History</h1>
        <div className="space-y-4">
          {mockHistory.map((item, i) => (
            <motion.div key={item.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
              <Card>
                <CardContent className="p-6 flex justify-between items-center">
                  <div>
                    <p className="font-semibold text-text-primary">{item.dishName}</p>
                    <p className="text-sm text-text-muted">{item.cookName} • {item.date}</p>
                  </div>
                  <span className="px-3 py-1 rounded-full text-sm bg-green-100 text-green-800">{item.status}</span>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
