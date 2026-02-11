import Navbar from '@/components/layout/Navbar';
import Hero from '@/components/sections/Hero';
import Fleet from '@/components/sections/Fleet';
import WhyUs from '@/components/sections/WhyUs';
import HowItWorks from '@/components/sections/HowItWorks';
import Testimonials from '@/components/sections/Testimonials';
import FinalCTA from '@/components/sections/FinalCTA';
import Footer from '@/components/layout/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="pb-14 md:pb-0">
        <Hero />
        <Fleet />
        <WhyUs />
        <HowItWorks />
        <Testimonials />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
