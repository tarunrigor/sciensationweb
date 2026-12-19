import { useState } from 'react';
import { Section, H2, Eyebrow, blue } from '@/src/components/ui/Section';

/* All 50 jurors from the earlier sciensation.tv roster (Heritage.tsx at HEAD), titles and years as written there.
   Overseas first. Tarun, 19 Dec 2026: show every one; as on the old page: 10 first, the rest on click, with country flags. */
const judges = [
  { name: 'Dr. Michael Lissack', title: 'President, American Society for Cybernetics', country: 'USA', year: 2021, image: '/images/jurors/michaellissack.png' },
  { name: 'Dave Snowden', title: 'Founder & CSO, Cognitive Edge', country: 'England', year: 2021, image: '/images/jurors/davesnowden.png' },
  { name: 'Dr. Matti Itkonen', title: 'Cultural Philosopher, University of Jyväskylä', country: 'Finland', year: 2021, image: '/images/jurors/MattiItkonen.png' },
  { name: 'Humberto Schwab', title: 'Founder, Socratic Design Academy', country: 'Spain', year: 2020, image: '/images/jurors/HumbertoSchwab.png' },
  { name: 'Dr. David Willows', title: 'Director of Advancement, University of Brussels', country: 'Belgium', year: 2021, image: '/images/jurors/davidwillows.png' },
  { name: 'Nastaran Bisheban', title: 'CTO, KFC Canada', country: 'Canada', year: 2021, image: '/images/jurors/nastaranbisheban.png' },
  { name: 'Dr. Alexandra Rogacheva', title: 'CoFounder, Simplarity', country: 'England', year: 2020, image: '/images/jurors/alexandrarogacheva.png' },
  { name: 'Dr. Lucas Nyabero', title: 'Founder, Elara Health', country: 'Kenya', year: 2021, image: '/images/jurors/other/lucasnyabero.png' },
  { name: 'Javagal Srinath', title: 'Former Indian Fast Bowler', country: 'India', year: 2016, image: '/images/jurors/other/javagalsrinath.png' },
  { name: 'Jayesh Ranjan', title: 'IAS Officer, Govt of Telangana', country: 'India', year: 2017, image: '/images/jurors/other/jayeshranjan.png' },
  { name: 'Pallam Raju', title: 'Former Minister, H.R.D.', country: 'India', year: 2020, image: '/images/jurors/other/pallamraju.png' },
  { name: 'Nagesh Kukunoor', title: 'Film-Maker', country: 'India', year: 2016, image: '/images/jurors/other/nageshkukunoor.png' },
  { name: 'Raghu Seelamsetty', title: 'Founder, Escape Velocity', country: 'India', year: 2017, image: '/images/jurors/raghuseelamsetty.jpg' },
  { name: 'Sandeep Dikshit', title: 'Former MP, Govt of India', country: 'India', year: 2020, image: '/images/jurors/other/sandeepdikshit.png' },
  { name: 'Kashyap Kompella', title: 'Hyderabad Chair, StartupGrind', country: 'India', year: 2017, image: '/images/jurors/KashyapKompella.png' },
  { name: 'Abhinav Gupta', title: 'AVP Innovation, Broadridge', country: 'India', year: 2023, image: '/images/jurors/abhinavgupta.png' },
  { name: 'Prof. Geeta Durairajan', title: 'Professor, EFLU Hyderabad', country: 'India', year: 2016, image: '/images/jurors/other/geetadurairajan.png' },
  { name: 'Sriram Karri', title: 'Editor, Deccan Chronicle', country: 'India', year: 2017, image: '/images/jurors/other/sriramkarri.png' },
  { name: 'Dr. Suryesh Namdeo', title: 'Program Officer, DST, Govt of India', country: 'India', year: 2020, image: '/images/jurors/other/suryeshnamdeo.png' },
  { name: 'Prithvi Chaitanya', title: 'Head, Corporate Innovation, Hexagon', country: 'India', year: 2023, image: '/images/jurors/other/prithvichaitanya.png' },
  { name: 'Marri Adithya Reddy', title: 'Secretary, Telangana Pradesh Congress Committee', country: 'India', year: 2018, image: '/images/jurors/other/marriadithyareddy.png' },
  { name: 'Dr. Ritesh Khunyakari', title: 'Asst Professor, TISS Hyderabad', country: 'India', year: 2016, image: '/images/jurors/riteshkhunyakari.png' },
  { name: 'Hariharan Anand', title: 'Fractional CTO', country: 'India', year: 2021, image: '/images/jurors/other/hariharananand.png' },
  { name: 'Gautam Seth', title: 'CTO, Thinkzy', country: 'India', year: 2021, image: '/images/jurors/other/gautamseth.png' },
  { name: 'Dr. Uma Joseph', title: 'HOD, St. Francis College', country: 'India', year: 2016, image: '/images/jurors/umajoseph.png' },
  { name: 'Sujiv Nair', title: 'CEO, TASK', country: 'India', year: 2016, image: '/images/jurors/sujivnair.png' },
  { name: 'Pallav Bajjuri', title: 'Founder, IPx', country: 'India', year: 2018, image: '/images/jurors/other/pallavbajjuri.png' },
  { name: 'Raghu Kanchustambham', title: 'CEO, ConceptWaves', country: 'India', year: 2017, image: '/images/jurors/other/raghukanchustambham.png' },
  { name: 'Dr. Ramanjaneyulu G.V.', title: 'Executive Director, CSA', country: 'India', year: 2015, image: '/images/jurors/ramanjaneyulugv.png' },
  { name: 'Vijay Vedantam', title: 'Secretary, Hyderabad Management Association', country: 'India', year: 2017, image: '/images/jurors/vijayvedantam.png' },
  { name: 'Dr. Chandrasekhar D.P.', title: 'CEO, JGI Schools', country: 'India', year: 2016, image: '/images/jurors/other/chandrasekhardp.png' },
  { name: 'K.P. Madhu', title: 'Science Media Production Expert', country: 'India', year: 2017, image: '/images/jurors/other/kpmadhu.png' },
  { name: 'Dr. Jayasree Subramanian', title: 'Associate Professor, TISS Hyderabad', country: 'India', year: 2016, image: '/images/jurors/other/jayasreesubramanian.png' },
  { name: 'Prof. Kumar Eswaran', title: 'Mathematician', country: 'India', year: 2017, image: '/images/jurors/other/kumareswaran.png' },
  { name: 'Dr. Soma Paul', title: 'Associate Professor, IIIT Hyderabad', country: 'India', year: 2016, image: '/images/jurors/other/somapaul.png' },
  { name: 'Prof. Susie Tharu', title: 'Professor, EFLU Hyderabad', country: 'India', year: 2018, image: '/images/jurors/other/susietharu.png' },
  { name: 'Vijay Marur', title: 'Veteran Ad Film Maker', country: 'India', year: 2017, image: '/images/jurors/other/vijaymarur.png' },
  { name: 'L. Ravichander', title: 'Designated Senior Counsel, AP & TS High Court', country: 'India', year: 2017, image: '/images/jurors/other/lravichander.png' },
  { name: 'Dr. Lavanya Suresh', title: 'Faculty, TISS Hyderabad', country: 'India', year: 2016, image: '/images/jurors/other/lavanyasuresh.png' },
  { name: 'John Hemanth Kumar', title: 'Educational Psychologist', country: 'India', year: 2016, image: '/images/jurors/other/johnhemanthkumar.png' },
  { name: 'Dr. Vishnuprivya', title: 'Sr Scientist, CCMB', country: 'India', year: 2017, image: '/images/jurors/other/vishnupriya.png' },
  { name: 'Pramod Reddy', title: 'Lawyer', country: 'India', year: 2016, image: '/images/jurors/other/pramodreddy.png' },
  { name: 'Ashish Srivastava', title: 'Founder, Shiksharth', country: 'India', year: 2020, image: '/images/jurors/other/ashishsrivastava.png' },
  { name: 'S.G. Srinivas', title: 'Scientific Motivator', country: 'India', year: 2020, image: '/images/jurors/other/sgsrinivas.png' },
  { name: 'Prof. Karanam Pushpanadham', title: 'Professor, M.S. University of Baroda', country: 'India', year: 2020, image: '/images/jurors/other/karanampushpanadham.png' },
  { name: 'Karthi Subbaraman', title: 'Founder, Oghma Design', country: 'India', year: 2017, image: '/images/jurors/other/karthisubbaraman.png' },
  { name: 'Pramod Ponnaluri', title: 'Founder, Kitki', country: 'India', year: 2015, image: '/images/jurors/other/pramodponnaluri.png' },
  { name: 'Pranith Simha', title: 'Founder, Bachpan Banao', country: 'India', year: 2016, image: '/images/jurors/other/pranithsimha.png' },
  { name: 'Deepa Kiran', title: 'Storyteller', country: 'India', year: 2017, image: '/images/jurors/other/deepakiran.png' },
  { name: 'Kalpana Ramesh', title: 'Founder, SAHE', country: 'India', year: 2018, image: '/images/jurors/other/kalpanaramesh.png' },
];

const codes: Record<string, string> = { India: 'in', USA: 'us', England: 'gb-eng', Finland: 'fi', Belgium: 'be', Kenya: 'ke', Spain: 'es', Canada: 'ca' };
const flag = (c: string) => `/images/flags/${codes[c] ?? 'in'}.png`; /* self-hosted copies of flagcdn w40 */
const initials = (n: string) => {
  const p = n.replace(/^(Dr|Prof)\.\s*/i, '').split(' ');
  return (p[0]?.[0] ?? '') + (p[p.length - 1]?.[0] ?? '');
};

const Person = ({ j }: { j: typeof judges[number] }) => {
  const [err, setErr] = useState(false);
  return (
    <div className="group flex flex-col items-center text-center">
      <div className="w-[72px] h-[72px] sm:w-20 sm:h-20 rounded-full overflow-hidden border-2 border-[#0033CC]/15 group-hover:border-[#0033CC]/40 transition-colors bg-[#0033CC]/10 flex items-center justify-center">
        {err ? (
          <span className="text-lg font-mono font-bold text-[#0033CC]/50">{initials(j.name)}</span>
        ) : (
          <img src={j.image} alt={j.name} loading="lazy" onError={() => setErr(true)} className="w-full h-full object-cover" />
        )}
      </div>
      <p className="mt-3 text-[13px] font-bold text-[#1A1A1A] leading-tight">{j.name}</p>
      <p className="mt-1 text-[11px] text-[#4A4A4A] leading-snug max-w-[170px]">{j.title}</p>
      <div className="mt-2 flex flex-col items-center gap-1">
        <img src={flag(j.country)} alt={j.country} title={j.country} className="w-5 h-[14px] object-cover rounded-[2px]" />
        <span className="font-mono text-[10px] text-[#0033CC]/60">{j.year}</span>
      </div>
    </div>
  );
};

const FEATURED = 10;

export const Judges = () => {
  const [all, setAll] = useState(false);
  const shown = all ? judges : judges.slice(0, FEATURED);
  return (
    <Section tone="cream">
      <Eyebrow>Jurors</Eyebrow>
      <H2 className="max-w-4xl">Who our children have been in dialogue with, <span className={blue}>since 2011</span>.</H2>

      <div className="mt-10 sm:mt-14 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-4 sm:gap-x-6 gap-y-8 sm:gap-y-10">
        {shown.map((j) => <Person key={j.name} j={j} />)}
      </div>

      <div className="mt-10 sm:mt-12 text-center">
        <button
          onClick={() => setAll(!all)}
          className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#0033CC]/70 hover:text-[#0033CC] transition-colors cursor-pointer"
        >
          {all ? '← Show featured 10' : `Explore all ${judges.length} jurors →`}
        </button>
      </div>
      <p className="mt-6 text-center font-mono text-[10px] italic text-[#8A8A8A]">Designations are as on the date the juror attended the dialogue.</p>
    </Section>
  );
};
