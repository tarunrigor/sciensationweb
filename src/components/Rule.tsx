import { Section, Statement, Eyebrow, blue } from '@/src/components/ui/Section';
import { VideoCard } from '@/src/components/ui/VideoCard';

/* The scoring rule and what a parent signs up for. Plan facts set by Tarun, 19 Dec 2026; fees are given on the call. */
const cells = [
  { k: 'Grades', v: 'IV to XII, grouped by grade' },
  { k: 'Where', v: 'Online, live' },
  { k: 'Topics', v: 'Business, technology, servant leadership' },
  { k: 'Group', v: 'Five children. Twice a week, 60 minutes. Taken by the quarter.' },
  { k: 'One-on-one', v: 'One child, one coach. A 5-week course, one hour a week.' },
  { k: 'To start', v: 'One free trial dialogue. Fees are shared on the call after it.' },
];

export const Rule = () => (
  <Section tone="cream">
    <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
      <div>
        <Eyebrow>The scoring rule</Eyebrow>
        <Statement>An interesting wrong answer scores <span className={blue}>higher</span> than a correct one.</Statement>
      </div>
      <VideoCard id="C72ZHShocfU" caption="A group of children building one idea together" />
    </div>

    <div className="mt-12 sm:mt-20 grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
      {cells.map((c) => (
        <div key={c.k} className="rounded-xl bg-white border border-[#E8E4E0] p-4 sm:p-6">
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.15em] sm:tracking-[0.25em] text-[#0033CC]">{c.k}</p>
          <p className="mt-2 sm:mt-3 text-[14px] sm:text-[16px] text-[#1A1A1A] leading-snug">{c.v}</p>
        </div>
      ))}
    </div>
  </Section>
);
