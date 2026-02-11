import Link from 'next/link';
import { Header } from '@/components/layout/header';

export default function CookLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-canvas">
      <Header />
      <div className="flex">
        <aside className="hidden lg:block w-64 shrink-0 border-r border-primary/10 bg-surface/30 p-6">
          <nav className="space-y-1">
            <Link href="/cook" className="block px-4 py-2 rounded-maahaar text-sm font-medium text-text-primary hover:bg-primary/5">
              Dashboard
            </Link>
            <Link href="/cook/batches" className="block px-4 py-2 rounded-maahaar text-sm font-medium text-text-primary hover:bg-primary/5">
              Batches
            </Link>
            <Link href="/cook/earnings" className="block px-4 py-2 rounded-maahaar text-sm font-medium text-text-muted hover:bg-primary/5 hover:text-text-primary">
              Earnings
            </Link>
            <Link href="/cook/complaints" className="block px-4 py-2 rounded-maahaar text-sm font-medium text-text-muted hover:bg-primary/5 hover:text-text-primary">
              Complaints
            </Link>
          </nav>
        </aside>
        <main className="flex-1">{children}</main>
      </div>
    </div>
  );
}
