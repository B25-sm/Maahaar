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
    <section className="section-padding">
      <div className="content-max">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          className="flex flex-col lg:flex-row gap-16 lg:gap-20 xl:gap-24 items-start"
        >
          <div className="lg:max-w-[26rem]">
            <h2 className="font-heading text-display-lg font-bold text-text-primary">
              Featured Dishes
            </h2>
            <p className="mt-3 text-[1.125rem] text-primary font-medium tracking-tight">Home-Cooked</p>
            <p className="mt-5 text-body-lg text-text-muted leading-relaxed">
              Every dish goes through rigorous inspection before it reaches you. Fresh batches, traceable to the cook and inspector.
            </p>
            <Button className="mt-8" asChild>
              <Link href="/customer/menu">Order Now</Link>
            </Button>
          </div>
          <div className="flex-1 grid sm:grid-cols-2 gap-6 lg:gap-8">
            {featuredDishes.map((dish, i) => (
              <motion.div
                key={dish.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <Card className="overflow-hidden hover:shadow-elevated transition-all duration-300 group">
                  <Link href={`/customer/menu?dish=${dish.id}`}>
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image
                        src={dish.image}
                        alt={dish.name}
                        fill
                        className="object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                        sizes="(max-width: 640px) 100vw, 50vw"
                      />
                    </div>
                    <CardContent className="p-6">
                      <h3 className="font-heading text-[1.125rem] font-semibold text-text-primary">{dish.name}</h3>
                      <p className="text-[0.9375rem] text-text-muted mt-2 leading-relaxed">{dish.description}</p>
                      <div className="mt-4 flex items-center justify-between">
                        <div className="flex items-center gap-2.5 text-[0.9375rem]">
                          <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                          <span className="font-medium text-text-secondary">{dish.rating}</span>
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
