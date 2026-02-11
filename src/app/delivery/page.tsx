'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Truck, MapPin, CheckCircle } from 'lucide-react';

const mockDeliveries = [
  {
    id: 'DEL-001',
    orderId: 'ORD-001',
    items: 'Dal Makhani × 2, Palak Paneer × 1',
    address: '123 Block A, Sector 5',
    status: 'assigned',
  },
  {
    id: 'DEL-002',
    orderId: 'ORD-003',
    items: 'Chicken Curry × 1',
    address: '456 Block B, Sector 3',
    status: 'picked_up',
  },
];

export default function DeliveryPage() {
  return (
    <div className="p-6 lg:p-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="font-heading text-display-md font-bold text-text-primary mb-2">Delivery Partner</h1>
        <p className="text-text-muted mb-8">Manage your assigned deliveries.</p>
        <div className="space-y-4">
          {mockDeliveries.map((d, i) => (
            <motion.div
              key={d.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Card>
                <CardContent className="p-6">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div>
                      <p className="font-mono text-sm text-text-muted">{d.orderId}</p>
                      <h3 className="font-heading text-lg font-semibold text-text-primary mt-1">{d.items}</h3>
                      <p className="text-sm text-text-muted mt-2 flex items-center gap-2">
                        <MapPin className="w-4 h-4" /> {d.address}
                      </p>
                    </div>
                    <div className="flex gap-2 shrink-0">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-medium ${
                          d.status === 'assigned' ? 'bg-amber-100 text-amber-800' : 'bg-blue-100 text-blue-800'
                        }`}
                      >
                        {d.status.replace('_', ' ')}
                      </span>
                      {d.status === 'assigned' && (
                        <Button size="sm">Picked Up</Button>
                      )}
                      {d.status === 'picked_up' && (
                        <Button size="sm">
                          <CheckCircle className="w-4 h-4 mr-1" /> Delivered
                        </Button>
                      )}
                    </div>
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
