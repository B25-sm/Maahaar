import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t border-primary/10 bg-surface/50 py-12">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <Link href="/" className="font-heading text-2xl font-bold text-primary">
              Maahaar
            </Link>
            <p className="mt-3 text-sm text-text-muted max-w-md">
              Hyperlocal home-cooked food marketplace. Every dish is inspected, hygienic, and accountable.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-text-primary mb-3">Explore</h4>
            <ul className="space-y-2 text-sm text-text-muted">
              <li><Link href="/customer/menu" className="hover:text-primary transition-colors">Menu</Link></li>
              <li><Link href="/#how-it-works" className="hover:text-primary transition-colors">How it Works</Link></li>
              <li><Link href="/cook" className="hover:text-primary transition-colors">Become a Cook</Link></li>
              <li><Link href="/delivery" className="hover:text-primary transition-colors">Delivery Partners</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-text-primary mb-3">Support</h4>
            <ul className="space-y-2 text-sm text-text-muted">
              <li><Link href="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
              <li><Link href="/faq" className="hover:text-primary transition-colors">FAQ</Link></li>
              <li><Link href="/privacy" className="hover:text-primary transition-colors">Privacy</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-10 pt-8 border-t border-primary/10 text-center text-sm text-text-muted">
          © {new Date().getFullYear()} Maahaar. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
