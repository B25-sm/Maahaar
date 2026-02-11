'use client';

import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowLeft, Star, ChefHat, ClipboardCheck } from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';
import { mockDishes } from '@/lib/mock-data';

const gunaLabels = { sattva: 'Sattva (Pure)', rajas: 'Rajas (Energetic)', tamas: 'Tamas (Grounding)' } as const;

export default function DishDetailPage() {
  const params = useParams();
  const router = useRouter();
  const addItem = useCartStore((s) => s.addItem);
  const [qty, setQty] = useState(1);
  const dish = mockDishes.find((d) => d.id === params.id);

  if (!dish) {
    return (
      <div className="mx-auto max-w-7xl px-6 py-16 text-center">
        <p className="text-text-muted">Dish not found.</p>
        <Button variant="secondary" className="mt-4" onClick={() => router.back()}>
          Go Back
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <Link
        href="/customer/menu"
        className="inline-flex items-center gap-2 text-text-muted hover:text-primary transition-colors mb-8"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Menu
      </Link>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid lg:grid-cols-2 gap-12"
      >
        <div className="relative aspect-[4/3] lg:aspect-square rounded-maahaar-xl overflow-hidden shadow-elevated">
          <Image
            src={dish.image!}
            alt={dish.name}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority
          />
        </div>
        <div>
          <span className="inline-block px-3 py-1 rounded-md bg-primary/10 text-primary text-sm font-medium mb-4">
            {gunaLabels[dish.guna]}
          </span>
          <h1 className="font-heading text-display-lg font-bold text-text-primary">{dish.name}</h1>
          <p className="mt-4 text-text-muted">{dish.description}</p>
          <div className="mt-6 flex items-center gap-4">
            <div className="flex items-center gap-1">
              <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
              <span className="font-medium">{dish.rating}</span>
            </div>
            <span className="text-text-muted">Spice level: {dish.spiceLevel}/5</span>
          </div>
          <div className="mt-8 space-y-4">
            <Card className="bg-surface/80">
              <CardContent className="p-4 flex items-center gap-3">
                <ChefHat className="w-8 h-8 text-primary" />
                <div>
                  <p className="text-sm text-text-muted">Cooked by</p>
                  <p className="font-semibold text-text-primary">{dish.cookName}</p>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-surface/80">
              <CardContent className="p-4 flex items-center gap-3">
                <ClipboardCheck className="w-8 h-8 text-primary" />
                <div>
                  <p className="text-sm text-text-muted">Inspected</p>
                  <p className="font-semibold text-text-primary">Batch #{dish.batchId}</p>
                </div>
              </CardContent>
            </Card>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-sm text-text-muted">Qty</span>
              <select
                value={qty}
                onChange={(e) => setQty(Number(e.target.value))}
                className="rounded-maahaar border border-primary/20 bg-surface px-4 py-2"
              >
                {Array.from({ length: Math.min(dish.availableQty, 10) }, (_, i) => i + 1).map((n) => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </select>
            </div>
            <div className="text-2xl font-heading font-bold text-primary">₹{dish.price * qty}</div>
            <Button
              size="lg"
              onClick={() => {
                addItem({
                  dishId: dish.id,
                  name: dish.name,
                  price: dish.price,
                  quantity: qty,
                  cookId: dish.cookId,
                  cookName: dish.cookName,
                  image: dish.image,
                });
                router.push('/customer/cart');
              }}
            >
              Add to Cart
            </Button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
