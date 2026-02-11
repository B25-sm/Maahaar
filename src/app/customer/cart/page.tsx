'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useCartStore } from '@/store/useCartStore';
import { Minus, Plus, Trash2 } from 'lucide-react';

export default function CartPage() {
  const router = useRouter();
  const { items, updateQuantity, removeItem, total } = useCartStore();

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-6 py-24 text-center">
        <h1 className="font-heading text-display-md font-bold text-text-primary">Your cart is empty</h1>
        <p className="mt-4 text-text-muted">Add some delicious home-cooked meals!</p>
        <Button className="mt-6" asChild>
          <Link href="/customer/menu">Browse Menu</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <h1 className="font-heading text-display-md font-bold text-text-primary mb-8">Cart</h1>
      <div className="space-y-4">
        {items.map((item) => (
          <motion.div
            key={item.id}
            layout
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="flex gap-4 rounded-maahaar-xl bg-surface p-4 shadow-soft border border-primary/5"
          >
            {item.image && (
              <div className="relative w-24 h-24 shrink-0 rounded-maahaar overflow-hidden">
                <Image src={item.image} alt={item.name} fill className="object-cover" />
              </div>
            )}
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-text-primary">{item.name}</h3>
              <p className="text-sm text-text-muted">{item.cookName}</p>
              <div className="mt-2 flex items-center gap-2">
                <button
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  className="w-8 h-8 rounded-lg border border-primary/20 flex items-center justify-center hover:bg-primary/5"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-8 text-center">{item.quantity}</span>
                <button
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="w-8 h-8 rounded-lg border border-primary/20 flex items-center justify-center hover:bg-primary/5"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="text-right">
              <p className="font-semibold text-primary">₹{item.price * item.quantity}</p>
              <button
                onClick={() => removeItem(item.id)}
                className="mt-2 text-text-muted hover:text-primary transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
      <div className="mt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
        <Link href="/customer/menu" className="text-primary hover:underline">
          Continue shopping
        </Link>
        <div className="flex items-center gap-4">
          <span className="font-heading text-xl font-bold text-text-primary">Total: ₹{total()}</span>
          <Button onClick={() => router.push('/customer/checkout')}>Proceed to Checkout</Button>
        </div>
      </div>
    </div>
  );
}
