import { Section, H2, Eyebrow } from '@/src/components/ui/Section';
import { VideoCard } from '@/src/components/ui/VideoCard';

/* From the DT pitch deck team slide (G:/Code/pitchdeck/index.html), the DT website bio and
   Tarun's mail signature (TEDx link), 19 Dec 2026. */
export const Coach = () => (
  <Section tone="navy">
    <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
      <div>
        <Eyebrow dark>Your coach</Eyebrow>
        <div className="flex items-center gap-4 sm:gap-5">
          <img src="/images/tarun.jpg" alt="Tarun Ayitam" className="w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-full object-cover shrink-0 ring-2 ring-[#FFD700]/40" />
          <div>
            <H2>Tarun Ayitam</H2>
            <p className="mt-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.12em] sm:tracking-[0.2em] text-white/55">CEO, DeepThought CultureTech Ventures</p>
          </div>
        </div>
        <p className="mt-6 sm:mt-8 text-[17px] sm:text-lg text-white/75 leading-relaxed max-w-lg">
          Madhava Maths Olympiad medalist. KVPY Research Fellow. Research projects at IIT Hyderabad, IMSc Chennai and IISER Pune. Moderating Sciensation dialogues since 2011.
        </p>
        <p className="mt-4 text-sm text-white/45">Groups are also run by coaches Tarun trains.</p>
      </div>
      <VideoCard id="5EV8QY-UP58" caption="TEDx: My 15-year journey in nurturing talent for a DeepTech future" />
    </div>
  </Section>
);
