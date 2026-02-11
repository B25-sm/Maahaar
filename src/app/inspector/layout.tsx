import Link from 'next/link';
import { Header } from '@/components/layout/header';

export default function InspectorLayout({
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
            <Link href="/inspector" className="block px-4 py-2 rounded-maahaar text-sm font-medium text-text-primary hover:bg-primary/5">
              Pending
            </Link>
            <Link href="/inspector/history" className="block px-4 py-2 rounded-maahaar text-sm font-medium text-text-muted hover:bg-primary/5 hover:text-text-primary">
              History
            </Link>
          </nav>
        </aside>
        <main className="flex-1">{children}</main>
      </div>
    </div>
  );
}
