import Navbar from '@/components/layout/Navbar';
import Hero from '@/components/sections/Hero';
import Problem from '@/components/sections/Problem';
import Transformation from '@/components/sections/Transformation';
import HowItWorks from '@/components/sections/HowItWorks';
import Features from '@/components/sections/Features';
import Testimonials from '@/components/sections/Testimonials';
import Stats from '@/components/sections/Stats';
import Pricing from '@/components/sections/Pricing';
import FAQ from '@/components/sections/FAQ';
import Footer from '@/components/layout/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-white font-sans selection:bg-primary/20 selection:text-primary">
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <Transformation />
        <HowItWorks />
        <Features />
        <Testimonials />
        <Stats />
        <Pricing />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
