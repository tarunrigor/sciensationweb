/* Layout system, styled after the earlier sciensation.tv: navy gradient and cream sections,
   heavy uppercase headlines, mono eyebrows. One container for nav, sections and footer. */
export const container = 'max-w-6xl mx-auto px-5 sm:px-6 md:px-10';

export const NAVY_BG = 'linear-gradient(180deg, #000A1F 0%, #001233 45%, #001A4D 75%, #001233 100%)';

const tones = {
  navy: 'text-white',
  cream: 'bg-[#FAF8F5] text-[#1A1A1A]',
  white: 'bg-white text-[#1A1A1A]',
};

export const Section = ({ tone = 'cream', id, children }: { tone?: keyof typeof tones; id?: string; children: React.ReactNode }) => (
  <section id={id} className={`${tones[tone]} py-16 md:py-24 lg:py-32`} style={tone === 'navy' ? { background: NAVY_BG } : undefined}>
    <div className={container}>{children}</div>
  </section>
);

export const Eyebrow = ({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) => (
  <div className={`eyebrow mb-4 ${dark ? 'text-[#FFD700]' : 'text-[#0033CC]'}`}>{children}</div>
);

export const H2 = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <h2 className={`text-[28px] sm:text-[34px] md:text-[44px] font-black uppercase tracking-[-0.035em] leading-[1] ${className}`}>{children}</h2>
);

/* Long sentences read quieter in sentence case: same weight family, smaller, not uppercase. */
export const Statement = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <h2 className={`text-[24px] sm:text-[28px] md:text-[34px] font-bold tracking-[-0.02em] leading-[1.25] ${className}`}>{children}</h2>
);

export const blue = 'text-[#0033CC]';
export const gold = 'text-[#FFD700]';

export const btn =
  'inline-flex items-center gap-3 rounded-md bg-[#FFD700] text-[#0A0A0A] px-6 sm:px-7 py-4 font-mono text-[11px] font-bold uppercase tracking-[0.15em] sm:tracking-[0.2em] hover:bg-[#F2CC00] transition-colors';
