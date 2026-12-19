import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { VideoCard } from '@/src/components/ui/VideoCard';
import { container, NAVY_BG, btn } from '@/src/components/ui/Section';

const ease = [0.22, 1, 0.36, 1] as const;

export const Hero = () => (
  <section className="relative lg:min-h-[100svh] flex flex-col justify-center pt-28 sm:pt-32 pb-16 sm:pb-24 text-white" style={{ background: NAVY_BG }}>
    <div className={`${container} w-full grid lg:grid-cols-[1.1fr_1fr] gap-10 lg:gap-16 items-center`}>
      <div>
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }} className="eyebrow text-[#FFD700] mb-6">
          Since 2011
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08, ease }}
          className="text-[38px] sm:text-[56px] xl:text-[68px] font-black uppercase tracking-[-0.045em] leading-[0.92]"
        >
          A Socratic Club for <span className="text-[#FFD700]">gifted children.</span>
        </motion.h1>

        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2, ease }} className="mt-6 sm:mt-8 max-w-xl">
          <p className="pl-4 border-l-2 border-[#FFD700] text-[17px] sm:text-lg md:text-xl text-white/85 leading-relaxed">
            Gifted, the way we mean it: children who question a lot, enjoy thinking and love to debate. <span className="text-white/50">Not marks. Not IQ.</span>
          </p>
          <p className="mt-6 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.12em] sm:tracking-[0.2em] text-white/45 leading-loose">
            Grades IV to XII · Online · Groups of five · Business, technology, servant leadership
          </p>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.32 }} className="mt-8 sm:mt-10">
          <a href="#cta" className={btn}>
            Book a free trial dialogue
            <ArrowRight className="w-4 h-4" />
          </a>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2, ease }}>
        <VideoCard id="_Evhs1c693Q" caption="Children in a Sciensation dialogue with jurors" />
      </motion.div>
    </div>
  </section>
);
