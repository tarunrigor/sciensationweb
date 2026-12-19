import { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { LogoLight } from '@/src/components/ui/Logo';
import { container } from '@/src/components/ui/Section';

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${scrolled ? 'bg-[#000A1F]/95 backdrop-blur-md border-b border-white/10' : 'bg-transparent'}`}>
      <div className={`${container} flex items-center justify-between h-[72px]`}>
        <a href="/" className="flex items-center"><LogoLight className="h-9" /></a>
        <a href="#cta" className="inline-flex items-center gap-2 rounded-md bg-[#FFD700] text-[#0A0A0A] px-4 py-2.5 font-mono text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-[#F2CC00] transition-colors whitespace-nowrap">
          <span className="hidden sm:inline">Book a free trial</span><span className="sm:hidden">Free trial</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </a>
      </div>
    </nav>
  );
};
