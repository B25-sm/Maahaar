import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 bg-canvas">
      <h1 className="font-heading text-display-lg font-bold text-text-primary">404</h1>
      <p className="mt-4 text-text-muted">Page not found.</p>
      <Button className="mt-8" asChild>
        <Link href="/">Go Home</Link>
      </Button>
    </div>
  );
}
