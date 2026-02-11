import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Hero } from '@/components/landing/hero';
import { TrustBadges } from '@/components/landing/trust-badges';
import { FeaturedDishes } from '@/components/landing/featured-dishes';
import { HowItWorks } from '@/components/landing/how-it-works';
import { CTASection } from '@/components/landing/cta-section';
import { ContributeCard } from '@/components/landing/contribute-card';

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-canvas">
      <Header />
      <main className="flex-1">
        <Hero />
        <TrustBadges />
        <FeaturedDishes />
        <HowItWorks />
        <CTASection />
      </main>
      <Footer />
      <ContributeCard />
    </div>
  );
}
