'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Star, Flame } from 'lucide-react';

const featuredDishes = [
  {
    id: '1',
    name: 'Dal Makhani',
    description: 'Creamy black lentils simmered overnight',
    price: 120,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&q=80',
  },
  {
    id: '2',
    name: 'Palak Paneer',
    description: 'Cottage cheese in spinach gravy',
    price: 140,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1574484284002-952d92456975?w=400&q=80',
  },
];

export function FeaturedDishes() {
  return (
    <section className="py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start"
        >
          <div className="lg:max-w-md">
            <h2 className="font-heading text-display-lg font-bold text-text-primary">
              Featured Dishes
            </h2>
            <p className="mt-2 text-lg text-primary font-medium">Home-Cooked</p>
            <p className="mt-4 text-text-muted">
              Every dish goes through rigorous inspection before it reaches you. Fresh batches, traceable to the cook and inspector.
            </p>
            <Button className="mt-6" asChild>
              <Link href="/customer/menu">Order Now</Link>
            </Button>
          </div>
          <div className="flex-1 grid sm:grid-cols-2 gap-6">
            {featuredDishes.map((dish, i) => (
              <motion.div
                key={dish.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="overflow-hidden hover:shadow-elevated transition-shadow duration-300 group">
                  <Link href={`/customer/menu?dish=${dish.id}`}>
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image
                        src={dish.image}
                        alt={dish.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 640px) 100vw, 50vw"
                      />
                    </div>
                    <CardContent className="p-5">
                      <h3 className="font-heading text-lg font-semibold text-text-primary">{dish.name}</h3>
                      <p className="text-sm text-text-muted mt-1">{dish.description}</p>
                      <div className="mt-3 flex items-center justify-between">
                        <div className="flex items-center gap-2 text-sm">
                          <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                          <span className="text-text-secondary">{dish.rating}</span>
                          <Flame className="w-4 h-4 text-primary" />
                        </div>
                        <span className="font-semibold text-primary">₹{dish.price}</span>
                      </div>
                    </CardContent>
                  </Link>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
