'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { MapPin, Filter, Star, Flame } from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';
import { mockDishes } from '@/lib/mock-data';
import type { Gunas } from '@/services/dishes';

const gunaLabels: Record<Gunas, string> = {
  sattva: 'Sattva (Pure)',
  rajas: 'Rajas (Energetic)',
  tamas: 'Tamas (Grounding)',
};

export default function MenuPage() {
  const [pincode, setPincode] = useState('110001');
  const [guna, setGuna] = useState<Gunas | 'all'>('all');
  const [spiceLevel, setSpiceLevel] = useState<number | 'all'>('all');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const addItem = useCartStore((s) => s.addItem);

  const filteredDishes = useMemo(() => {
    return mockDishes.filter((d) => {
      if (guna !== 'all' && d.guna !== guna) return false;
      if (spiceLevel !== 'all' && d.spiceLevel !== spiceLevel) return false;
      if (minPrice && d.price < Number(minPrice)) return false;
      if (maxPrice && d.price > Number(maxPrice)) return false;
      return true;
    });
  }, [guna, spiceLevel, minPrice, maxPrice]);

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <div className="flex flex-col lg:flex-row gap-8">
        <aside className="lg:w-72 shrink-0">
          <div className="sticky top-24 rounded-maahaar-xl bg-surface p-6 shadow-soft border border-primary/5 space-y-6">
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-text-primary mb-2">
                <MapPin className="w-4 h-4" /> Location
              </label>
              <Input
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                placeholder="Pincode"
              />
            </div>
            <div>
              <p className="flex items-center gap-2 text-sm font-medium text-text-primary mb-2">
                <Filter className="w-4 h-4" /> Guna
              </p>
              <div className="space-y-2">
                {(['all', 'sattva', 'rajas', 'tamas'] as const).map((g) => (
                  <button
                    key={g}
                    onClick={() => setGuna(g)}
                    className={`block w-full text-left px-4 py-2 rounded-maahaar border text-sm transition-colors ${
                      guna === g
                        ? 'border-primary bg-primary/10 text-primary'
                        : 'border-primary/20 text-text-muted hover:border-primary/40'
                    }`}
                  >
                    {g === 'all' ? 'All' : gunaLabels[g]}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm font-medium text-text-primary mb-2">Spice Level</p>
              <div className="flex flex-wrap gap-2">
                {(['all', 1, 2, 3, 4, 5] as const).map((s) => (
                  <button
                    key={String(s)}
                    onClick={() => setSpiceLevel(s)}
                    className={`px-3 py-1.5 rounded-maahaar border text-sm transition-colors ${
                      spiceLevel === s
                        ? 'border-primary bg-primary/10 text-primary'
                        : 'border-primary/20 text-text-muted hover:border-primary/40'
                    }`}
                  >
                    {s === 'all' ? 'All' : s}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm font-medium text-text-primary mb-2">Price Range (₹)</p>
              <div className="flex gap-2">
                <Input
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  placeholder="Min"
                  type="number"
                />
                <Input
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  placeholder="Max"
                  type="number"
                />
              </div>
            </div>
          </div>
        </aside>
        <div className="flex-1">
          <div className="flex items-center justify-between mb-6">
            <h1 className="font-heading text-display-md font-bold text-text-primary">
              Available Dishes
            </h1>
            <Button variant="secondary" size="sm" asChild>
              <Link href="/customer/orders">My Orders</Link>
            </Button>
          </div>
          <AnimatePresence mode="wait">
            {filteredDishes.length === 0 ? (
              <motion.p
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-text-muted py-12 text-center"
              >
                No dishes match your filters.
              </motion.p>
            ) : (
              <motion.div
                key="grid"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6"
              >
                {filteredDishes.map((dish, i) => (
                  <motion.div
                    key={dish.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Card className="overflow-hidden hover:shadow-elevated transition-shadow h-full flex flex-col">
                      <Link href={`/customer/menu/${dish.id}`} className="block flex-1">
                        <div className="relative aspect-[4/3] overflow-hidden">
                          <Image
                            src={dish.image!}
                            alt={dish.name}
                            fill
                            className="object-cover hover:scale-105 transition-transform duration-500"
                            sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                          />
                          <span className="absolute top-2 left-2 px-2 py-1 rounded-md bg-primary/90 text-text-onPrimary text-xs font-medium">
                            {gunaLabels[dish.guna]}
                          </span>
                        </div>
                        <CardContent className="p-4 flex-1 flex flex-col">
                          <h3 className="font-heading text-lg font-semibold text-text-primary">
                            {dish.name}
                          </h3>
                          <p className="text-sm text-text-muted mt-1 line-clamp-2">
                            {dish.description}
                          </p>
                          <div className="mt-3 flex items-center justify-between">
                            <div className="flex items-center gap-2 text-sm">
                              <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                              <span className="text-text-secondary">{dish.rating}</span>
                              <Flame className="w-4 h-4 text-primary" />
                              <span className="text-text-muted">L{dish.spiceLevel}</span>
                            </div>
                            <span className="font-semibold text-primary">₹{dish.price}</span>
                          </div>
                        </CardContent>
                      </Link>
                      <div className="p-4 pt-0">
                        <Button
                          size="sm"
                          className="w-full"
                          onClick={() =>
                            addItem({
                              dishId: dish.id,
                              name: dish.name,
                              price: dish.price,
                              quantity: 1,
                              cookId: dish.cookId,
                              cookName: dish.cookName,
                              image: dish.image,
                            })
                          }
                        >
                          Add to Cart
                        </Button>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
