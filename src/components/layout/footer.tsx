import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t border-primary/[0.08] bg-surface/60 py-16 lg:py-20">
      <div className="content-max">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 lg:gap-16">
          <div className="md:col-span-2">
            <Link href="/" className="font-heading text-[1.5rem] font-bold text-primary tracking-[-0.02em]">
              Maahaar
            </Link>
            <p className="mt-4 text-[0.9375rem] text-text-muted max-w-sm leading-relaxed">
              Hyperlocal home-cooked food marketplace. Every dish is inspected, hygienic, and accountable.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-text-primary text-[0.9375rem] tracking-tight mb-4">Explore</h4>
            <ul className="space-y-3 text-[0.9375rem] text-text-muted">
              <li><Link href="/customer/menu" className="hover:text-primary transition-colors duration-200">Menu</Link></li>
              <li><Link href="/#how-it-works" className="hover:text-primary transition-colors duration-200">How it Works</Link></li>
              <li><Link href="/cook" className="hover:text-primary transition-colors duration-200">Become a Cook</Link></li>
              <li><Link href="/delivery" className="hover:text-primary transition-colors duration-200">Delivery Partners</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-text-primary text-[0.9375rem] tracking-tight mb-4">Support</h4>
            <ul className="space-y-3 text-[0.9375rem] text-text-muted">
              <li><Link href="/contact" className="hover:text-primary transition-colors duration-200">Contact</Link></li>
              <li><Link href="/faq" className="hover:text-primary transition-colors duration-200">FAQ</Link></li>
              <li><Link href="/privacy" className="hover:text-primary transition-colors duration-200">Privacy</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-14 pt-8 border-t border-primary/[0.08] text-center text-[0.8125rem] text-text-muted">
          © {new Date().getFullYear()} Maahaar. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
