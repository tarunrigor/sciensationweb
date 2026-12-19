import { Phone, Mail, Globe, Youtube, Instagram, Linkedin } from 'lucide-react';
import { LogoLight } from '@/src/components/ui/Logo';
import { container } from '@/src/components/ui/Section';

const connect = [
  { icon: Phone, label: '+91 7207001400', href: 'tel:+917207001400' },
  { icon: Mail, label: 'tarun@dtgrowthteams.com', href: 'mailto:tarun@dtgrowthteams.com' },
  { icon: Globe, label: 'www.dtgrowthteams.com', href: 'https://www.dtgrowthteams.com' },
];
const socials = [
  { icon: Youtube, label: 'YouTube', href: 'https://www.youtube.com/@deepthought896/videos' },
  { icon: Instagram, label: 'Instagram', href: 'https://www.instagram.com/deepthoughtculturetech/' },
  { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/company/dtgrowthteams' },
];

const Col = ({ title, items }: { title: string; items: typeof connect }) => (
  <div>
    <p className="eyebrow text-white/80 mb-6">{title}</p>
    <ul className="space-y-4">
      {items.map(({ icon: Icon, label, href }) => (
        <li key={label}>
          <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="flex items-center gap-3 text-sm text-white/55 hover:text-white transition-colors">
            <span className="w-8 h-8 rounded-md bg-white/[0.05] border border-white/10 flex items-center justify-center"><Icon className="w-3.5 h-3.5 text-[#FFD700]" /></span>
            {label}
          </a>
        </li>
      ))}
    </ul>
  </div>
);

export const Footer = () => (
  <footer className="bg-[#0A0A0F] text-white pt-14 sm:pt-20 pb-10">
    <div className={container}>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-[1.4fr_1fr_1fr] gap-10 md:gap-12">
        <div className="sm:col-span-2 md:col-span-1">
          <LogoLight className="h-10" />
          <p className="mt-6 text-sm text-white/50 leading-relaxed max-w-xs">Socratic Club for gifted children. Run by DeepThought CultureTech Ventures since 2011.</p>
        </div>
        <Col title="Connect" items={connect} />
        <Col title="Socials" items={socials} />
      </div>
      <p className="mt-12 sm:mt-16 pt-8 border-t border-white/10 font-mono text-[10px] uppercase tracking-[0.25em] text-white/35">© 2026 DeepThought CultureTech Ventures Pvt Ltd.</p>
    </div>
  </footer>
);
