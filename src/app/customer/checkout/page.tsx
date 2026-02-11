'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useCartStore } from '@/store/useCartStore';

export default function CheckoutPage() {
  const router = useRouter();
  const { items, total, clearCart } = useCartStore();
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    clearCart();
    setLoading(false);
    router.push('/customer/orders?placed=1');
  };

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-6 py-24 text-center">
        <h1 className="font-heading text-display-md font-bold text-text-primary">Cart is empty</h1>
        <Button className="mt-6" asChild>
          <Link href="/customer/menu">Browse Menu</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <h1 className="font-heading text-display-md font-bold text-text-primary mb-8">Checkout</h1>
      <form onSubmit={handlePlaceOrder} className="grid lg:grid-cols-2 gap-12">
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">Delivery Address</label>
            <Input
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="House no., Street, Area..."
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">Phone</label>
            <Input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="10-digit mobile number"
              required
            />
          </div>
          <div className="rounded-maahaar-xl bg-surface/80 p-4 border border-primary/10">
            <p className="text-sm text-text-muted">Payment: Cash on Delivery (mock)</p>
          </div>
        </div>
        <div>
          <div className="rounded-maahaar-xl bg-surface p-6 shadow-soft border border-primary/5 sticky top-24">
            <h2 className="font-heading text-lg font-semibold text-text-primary mb-4">Order Summary</h2>
            <ul className="space-y-2 mb-4">
              {items.map((i) => (
                <li key={i.id} className="flex justify-between text-sm">
                  <span>{i.name} × {i.quantity}</span>
                  <span>₹{i.price * i.quantity}</span>
                </li>
              ))}
            </ul>
            <div className="border-t border-primary/10 pt-4 flex justify-between font-semibold">
              <span>Total</span>
              <span className="text-primary">₹{total()}</span>
            </div>
            <Button type="submit" className="w-full mt-6" disabled={loading}>
              {loading ? 'Placing order...' : 'Place Order'}
            </Button>
            <p className="mt-4 text-xs text-text-muted text-center">
              Demo: Order will be recorded locally. No actual payment.
            </p>
          </div>
        </div>
      </form>
    </div>
  );
}
