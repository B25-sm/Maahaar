import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function CustomerPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-16">
      <div className="text-center">
        <h1 className="font-heading text-display-lg font-bold text-text-primary">
          Welcome to Maahaar
        </h1>
        <p className="mt-4 text-text-muted max-w-xl mx-auto">
          Browse fresh, inspected home-cooked meals available in your area.
        </p>
        <Button size="lg" className="mt-8" asChild>
          <Link href="/customer/menu">Browse Menu</Link>
        </Button>
      </div>
    </div>
  );
}
