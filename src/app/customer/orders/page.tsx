'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Truck, CheckCircle } from 'lucide-react';

const mockOrders = [
  {
    id: 'ORD-001',
    items: [{ name: 'Dal Makhani', quantity: 2, price: 120 }, { name: 'Palak Paneer', quantity: 1, price: 140 }],
    total: 380,
    status: 'out_for_delivery' as const,
    createdAt: '2025-02-12T10:00:00Z',
    estimatedDelivery: '2025-02-12T13:00:00Z',
  },
  {
    id: 'ORD-002',
    items: [{ name: 'Chicken Curry', quantity: 1, price: 180 }],
    total: 180,
    status: 'delivered' as const,
    createdAt: '2025-02-11T14:00:00Z',
    estimatedDelivery: '2025-02-11T17:00:00Z',
  },
];

const statusLabels: Record<string, string> = {
  pending: 'Pending',
  confirmed: 'Confirmed',
  preparing: 'Preparing',
  out_for_delivery: 'Out for Delivery',
  delivered: 'Delivered',
  cancelled: 'Cancelled',
};

export default function OrdersPage() {
  const searchParams = useSearchParams();
  const [showPlaced, setShowPlaced] = useState(false);

  useEffect(() => {
    if (searchParams.get('placed') === '1') setShowPlaced(true);
  }, [searchParams]);

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      {showPlaced && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 rounded-maahaar-xl bg-primary/10 border border-primary/20 p-4 flex items-center gap-3"
        >
          <CheckCircle className="w-8 h-8 text-primary" />
          <div>
            <p className="font-semibold text-text-primary">Order placed successfully!</p>
            <p className="text-sm text-text-muted">You can track it below.</p>
          </div>
        </motion.div>
      )}
      <h1 className="font-heading text-display-md font-bold text-text-primary mb-8">My Orders</h1>
      <div className="space-y-6">
        {mockOrders.map((order, i) => (
          <motion.div
            key={order.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card>
              <CardContent className="p-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <p className="font-mono text-sm text-text-muted">{order.id}</p>
                    <p className="font-semibold text-text-primary mt-1">₹{order.total}</p>
                    <p className="text-sm text-text-muted mt-1">
                      {order.items.map((i) => `${i.name} × ${i.quantity}`).join(', ')}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        order.status === 'delivered'
                          ? 'bg-green-100 text-green-800'
                          : order.status === 'out_for_delivery'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {statusLabels[order.status]}
                    </span>
                    <Truck className="w-5 h-5 text-primary" />
                  </div>
                </div>
                {order.status === 'out_for_delivery' && (
                  <div className="mt-4 pt-4 border-t border-primary/10">
                    <p className="text-sm text-text-muted">Estimated delivery: 1–2 hours</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
      <div className="mt-8">
        <Button variant="secondary" asChild>
          <Link href="/customer/menu">Browse Menu</Link>
        </Button>
      </div>
    </div>
  );
}
