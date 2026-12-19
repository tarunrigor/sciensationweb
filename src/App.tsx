import { Navbar } from '@/src/components/Navbar';
import { Hero } from '@/src/components/Hero';
import { WhyNow } from '@/src/components/WhyNow';
import { Rule } from '@/src/components/Rule';
import { Coach } from '@/src/components/Coach';
import { Judges } from '@/src/components/Judges';
import { Voices } from '@/src/components/Voices';
import { Trial } from '@/src/components/Trial';
import { Footer } from '@/src/components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#FAF8F5] font-sans text-[#1A1A1A] selection:bg-[#0033CC]/15 selection:text-[#002299]">
      <Navbar />

      <main>
        <Hero />
        <Judges />
        <WhyNow />
        <Rule />
        <Coach />
        <Voices />
        <Trial />
      </main>

      <Footer />
    </div>
  );
}
