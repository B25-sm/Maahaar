'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useAuthStore, type Role } from '@/store/useAuthStore';

const roles: { value: Role; label: string }[] = [
  { value: 'customer', label: 'Customer' },
  { value: 'cook', label: 'Home Cook' },
  { value: 'inspector', label: 'Inspector' },
  { value: 'delivery', label: 'Delivery Partner' },
];

export default function LoginPage() {
  const router = useRouter();
  const setAuth = useAuthStore((s) => s.setAuth);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<Role>('customer');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setAuth(
      { id: '1', name: 'Demo User', email, role, avatar: undefined },
      'mock-jwt-token'
    );
    const routes: Record<Role, string> = {
      customer: '/customer',
      cook: '/cook',
      inspector: '/inspector',
      delivery: '/delivery',
      admin: '/admin',
    };
    router.push(routes[role]);
  };

  return (
    <div className="min-h-screen bg-canvas flex flex-col">
      <header className="p-6">
        <Link href="/" className="font-heading text-2xl font-bold text-primary">Maahaar</Link>
      </header>
      <main className="flex-1 flex items-center justify-center px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md rounded-maahaar-xl bg-surface p-8 shadow-elevated border border-primary/5"
        >
          <h1 className="font-heading text-display-md font-bold text-text-primary">Login</h1>
          <p className="mt-2 text-text-muted">Sign in to continue</p>
          <form onSubmit={handleLogin} className="mt-8 space-y-6">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">Email</label>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">Password</label>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">Login as</label>
              <div className="grid grid-cols-2 gap-2">
                {roles.map((r) => (
                  <button
                    key={r.value}
                    type="button"
                    onClick={() => setRole(r.value)}
                    className={`px-4 py-2 rounded-maahaar border-2 text-sm font-medium transition-colors ${
                      role === r.value
                        ? 'border-primary bg-primary/10 text-primary'
                        : 'border-primary/20 text-text-muted hover:border-primary/40'
                    }`}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </div>
            <Button type="submit" className="w-full">Sign In</Button>
          </form>
          <p className="mt-6 text-center text-sm text-text-muted">
            Demo: Enter any email/password and select a role to continue.
          </p>
        </motion.div>
      </main>
    </div>
  );
}
